import { ChevronDown, LockKeyhole } from 'lucide-react'
import { formatDecimal, formatHours, formatMoney, titleCase } from '../lib/correspondence'
import type { AccountResult, Scenario } from '../types/scenario'

interface CorrespondencePanelProps {
  scenario: Scenario
  account: AccountResult
  boundaryId: string
  selectedComponentId: string | null
  onSelectComponent: (id: string | null) => void
}

export function CorrespondencePanel({
  scenario,
  account,
  boundaryId,
  selectedComponentId,
  onSelectComponent,
}: CorrespondencePanelProps) {
  const totalHours = scenario.labour_components.reduce((total, item) => total + Number(item.hours), 0)

  return (
    <section className="stage" aria-label="Live correspondence result">
      <div className="stage-heading">
        <div>
          <span className="section-label">THE CORRESPONDENCE TEST</span>
          <h2>What does money recognise in this labour history?</h2>
        </div>
        <span className="synthetic-badge">SYNTHETIC OUTPUT</span>
      </div>

      <div className="quantity-pair">
        <div className="quantity labour-quantity">
          <span>ACTUAL LABOUR INCLUDED</span>
          <strong data-testid="labour-hours">{formatHours(account.hours)}</strong>
          <small>Set by the labour genealogy and boundary</small>
        </div>
        <div className="quantity money-quantity">
          <span>MONETARY LABOUR EQUIVALENT</span>
          <strong data-testid="monetary-equivalent">{formatMoney(account.money)}</strong>
          <small>Hours × your declared £/hour coefficient</small>
        </div>
      </div>

      <div className="correspondence-explanation">
        <div>
          <span className="section-label">BOUNDARIES REVEAL INCLUSION</span>
          <p>Bring UK, offshore, stored, and reproductive labour into the account.</p>
        </div>
        <div>
          <span className="section-label">COEFFICIENTS REVEAL VALUATION</span>
          <p>Test how money recognises that activity and expose the gap between contribution and price.</p>
        </div>
      </div>

      <div className="visual-block">
        <div className="visual-title">
          <div>
            <span className="section-label">LABOUR GENEALOGY</span>
            <h3>{formatDecimal(account.hours)} of 14 hours inside this account</h3>
          </div>
          <span className="unit-note">Unit: actual hours</span>
        </div>
        <div className="genealogy-bar" role="img" aria-label={`${formatHours(account.hours)} included in the selected labour boundary`}>
          {scenario.labour_components.map((component, index) => {
            const included = account.included.some((item) => item.component_id === component.component_id)
            return (
              <span
                key={component.component_id}
                className={`labour-segment segment-${index} ${included ? 'included' : 'excluded'}`}
                style={{ width: `${(Number(component.hours) / totalHours) * 100}%` }}
                title={`${component.label}: ${component.hours} hours${included ? ', included' : ', outside boundary'}`}
              />
            )
          })}
        </div>
        <div className="visual-legend">
          <span><i className="legend-swatch rust" />Included labour</span>
          <span><i className="legend-swatch hollow" />Outside current boundary</span>
        </div>
      </div>

      <details className="account-details">
        <summary>
          <span>Inspect labour components, provenance, and formula</span>
          <ChevronDown className="details-chevron" size={18} aria-hidden="true" />
        </summary>
        <div className="account-details-content">
      <div className="component-ledger">
        <div className="ledger-heading">
          <span>COMPONENT</span><span>CLASSIFICATION</span><span>HOURS</span><span className="sr-only">DETAILS</span>
        </div>
        {scenario.labour_components.map((component, index) => {
          const included = account.included.some((item) => item.component_id === component.component_id)
          const expanded = selectedComponentId === component.component_id
          const term = account.terms.find((item) => item.component.component_id === component.component_id)
          return (
            <div className={`component-entry ${expanded ? 'expanded' : ''}`} key={component.component_id}>
              <button
                type="button"
                className="component-row"
                aria-expanded={expanded}
                aria-controls={`detail-${component.component_id}`}
                onClick={() => onSelectComponent(expanded ? null : component.component_id)}
              >
                <span className="component-name"><i className={`segment-dot segment-${index} ${included ? '' : 'muted'}`} />{component.label}</span>
                <span className={`inclusion-tag ${included ? 'included' : ''}`}>{included ? 'INCLUDED' : 'OUTSIDE'}</span>
                <span className="component-hours">{component.hours} h</span>
                <ChevronDown className="chevron" size={17} aria-hidden="true" />
              </button>
              {expanded && (
                <div className="component-detail" id={`detail-${component.component_id}`}>
                  <dl>
                    <div><dt>Basis</dt><dd>{titleCase(component.basis)}</dd></div>
                    <div><dt>State</dt><dd>{titleCase(component.state)}</dd></div>
                    <div><dt>Activity</dt><dd>{titleCase(component.activity_role)}</dd></div>
                    <div><dt>Value status</dt><dd>{titleCase(component.value_status)}</dd></div>
                    <div><dt>Provenance</dt><dd>{titleCase(component.source_status)}</dd></div>
                    <div><dt>Boundary</dt><dd>{boundaryId}</dd></div>
                  </dl>
                  <p className="component-calculation">
                    {term
                      ? `${component.hours} h × £${term.rate.toString()}/h = ${formatMoney(term.money)}`
                      : 'This component remains recorded outside the selected boundary.'}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="formula-block">
        <span className="section-label">DERIVATION</span>
        <code data-testid="account-formula">{account.formula}</code>
        <p>A declared coefficient relates money and hours while preserving both units.</p>
      </div>

      <div className="immutable-note">
        <LockKeyhole size={18} aria-hidden="true" />
        <p><strong>Actual hours are immutable.</strong> Coefficient and boundary controls change the current account while the historical labour record stays fixed.</p>
      </div>
        </div>
      </details>
    </section>
  )
}
