import Decimal from 'decimal.js'
import type { AccountResult, CorrespondenceRule, LabourBoundary, Scenario } from '../types/scenario'

export const BOUNDARY_COPY: Record<string, { title: string; description: string }> = {
  direct: {
    title: 'UK direct labour',
    description: 'Current living labour directly performed in UK production.',
  },
  stored: {
    title: 'UK territorial production',
    description: 'Adds previous labour transferred through produced inputs and capital.',
  },
  global: {
    title: 'Global production genealogy',
    description: 'Adds offshore direct labour supporting the same final basket.',
  },
  reproduction: {
    title: 'Extended social reproduction',
    description: 'Adds reproductive labour under its declared extended-reproduction classification.',
  },
}

export function getBoundaries(scenario: Scenario): LabourBoundary[] {
  const rule = scenario.correspondence_rules.find((item) => item.rule_id === 'boundary_demo')
  if (!rule?.boundaries) throw new Error('Boundary definition is missing')
  return rule.boundaries
}

export function getRule(scenario: Scenario, ruleId: string): CorrespondenceRule {
  const rule = scenario.correspondence_rules.find((item) => item.rule_id === ruleId)
  if (!rule) throw new Error(`Unknown correspondence rule: ${ruleId}`)
  return rule
}

export function calculateAccount(
  scenario: Scenario,
  boundaryId: string,
  ruleId: string,
  uniformRate: string,
  componentRates: Record<string, string>,
): AccountResult {
  const boundary = getBoundaries(scenario).find((item) => item.boundary_id === boundaryId)
  if (!boundary) throw new Error(`Unknown labour boundary: ${boundaryId}`)
  const rule = getRule(scenario, ruleId)
  const included = scenario.labour_components.filter((item) => boundary.included_components.includes(item.component_id))
  const terms = included.map((component) => {
    const rate = new Decimal(
      rule.rule_type === 'component_specific'
        ? componentRates[component.component_id] ?? '0'
        : uniformRate,
    )
    return { component, rate, money: new Decimal(component.hours).times(rate) }
  })
  const hours = included.reduce((total, item) => total.plus(item.hours), new Decimal(0))
  const money = terms.reduce((total, item) => total.plus(item.money), new Decimal(0))
  const isUniform = rule.rule_type !== 'component_specific'
  const formula = isUniform
    ? `M = (${included.map((item) => `${item.hours} h`).join(' + ')}) × £${uniformRate}/h = £${money.toString()}`
    : `M = ${terms.map((term) => `(${term.component.hours} h × £${term.rate.toString()}/h)`).join(' + ')} = £${money.toString()}`
  return { hours, money, included, formula, terms }
}

export function calculateFixedRule(scenario: Scenario, ruleId: string): AccountResult {
  const rule = getRule(scenario, ruleId)
  const ids = rule.included_components ?? []
  const boundaryId = ids.includes('reproductive') ? 'reproduction' : 'global'
  const rate = rule.rates_gbp_per_hour.all ?? '0'
  return calculateAccount(scenario, boundaryId, ruleId, rate, {})
}

export function defaultComponentRates(scenario: Scenario): Record<string, string> {
  const rule = getRule(scenario, 'differentiated_exclusion')
  return Object.fromEntries(
    scenario.labour_components.map((component) => [
      component.component_id,
      rule.rates_gbp_per_hour[component.component_id] ?? '0',
    ]),
  )
}

export function formatDecimal(value: Decimal): string {
  return value.toFixed(value.decimalPlaces())
}

export function formatMoney(value: Decimal): string {
  const sign = value.isNegative() ? '−' : ''
  return `${sign}£${value.abs().toFixed(value.abs().decimalPlaces())}`
}

export function formatHours(value: Decimal): string {
  return `${formatDecimal(value)} h`
}

export function titleCase(value: string): string {
  return value.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}
