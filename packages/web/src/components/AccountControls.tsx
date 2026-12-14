import { RotateCcw } from 'lucide-react'
import { BOUNDARY_COPY, defaultComponentRates, getBoundaries, getRule } from '../lib/correspondence'
import type { Scenario } from '../types/scenario'

interface AccountControlsProps {
  scenario: Scenario
  boundaryId: string
  ruleId: string
  uniformRate: string
  componentRates: Record<string, string>
  onBoundaryChange: (value: string) => void
  onRuleChange: (value: string) => void
  onUniformRateChange: (value: string) => void
  onComponentRatesChange: (value: Record<string, string>) => void
  onReset: () => void
}

const RULES = [
  { id: 'uniform_low', label: 'Uniform £8' },
  { id: 'boundary_demo', label: 'Uniform £12' },
  { id: 'uniform_high', label: 'Uniform £14' },
  { id: 'differentiated_exclusion', label: 'Differentiated' },
]

export function AccountControls({
  scenario,
  boundaryId,
  ruleId,
  uniformRate,
  componentRates,
  onBoundaryChange,
  onRuleChange,
  onUniformRateChange,
  onComponentRatesChange,
  onReset,
}: AccountControlsProps) {
  const boundaries = getBoundaries(scenario)
  const activeBoundary = boundaries.find((item) => item.boundary_id === boundaryId)
  const differentiated = ruleId === 'differentiated_exclusion'

  function chooseRule(id: string) {
    onRuleChange(id)
    if (id === 'differentiated_exclusion') {
      onComponentRatesChange(defaultComponentRates(scenario))
    } else {
      onUniformRateChange(getRule(scenario, id).rates_gbp_per_hour.all ?? '12')
    }
  }

  return (
    <aside className="control-rail" aria-label="Correspondence controls">
      <div className="control-heading">
        <div>
          <span className="section-label">MODEL CONTROLS</span>
          <h2>Set the account</h2>
        </div>
        <button className="icon-button" type="button" onClick={onReset} aria-label="Reset correspondence controls" title="Reset controls">
          <RotateCcw size={18} aria-hidden="true" />
        </button>
      </div>

      <fieldset className="control-group">
        <legend>Labour boundary</legend>
        <p className="control-help">Each larger boundary contains every earlier component once.</p>
        <div className="boundary-list">
          {boundaries.map((boundary) => {
            const copy = BOUNDARY_COPY[boundary.boundary_id]
            const hours = scenario.labour_components
              .filter((item) => boundary.included_components.includes(item.component_id))
              .reduce((total, item) => total + Number(item.hours), 0)
            return (
              <label className={`boundary-option ${boundaryId === boundary.boundary_id ? 'selected' : ''}`} key={boundary.boundary_id}>
                <input
                  type="radio"
                  name="labour-boundary"
                  value={boundary.boundary_id}
                  checked={boundaryId === boundary.boundary_id}
                  onChange={() => onBoundaryChange(boundary.boundary_id)}
                />
                <span className="radio-mark" aria-hidden="true" />
                <span className="boundary-copy">
                  <strong>{copy.title}</strong>
                  <span>{copy.description}</span>
                </span>
                <span className="boundary-hours">{hours} h</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="control-group">
        <legend>Money–labour correspondence</legend>
        <p className="control-help">A scenario coefficient, not an observed wage or universal value conversion.</p>
        <div className="rule-grid">
          {RULES.map((rule) => (
            <button
              key={rule.id}
              type="button"
              className={ruleId === rule.id ? 'active' : ''}
              aria-pressed={ruleId === rule.id}
              onClick={() => chooseRule(rule.id)}
            >
              {rule.label}
            </button>
          ))}
        </div>

        {!differentiated ? (
          <div className="slider-control">
            <div className="slider-label">
              <label htmlFor="uniform-rate">Uniform coefficient</label>
              <output htmlFor="uniform-rate">£{uniformRate}/h</output>
            </div>
            <input
              id="uniform-rate"
              type="range"
              min="0"
              max="24"
              step="0.5"
              value={uniformRate}
              onChange={(event) => onUniformRateChange(event.target.value)}
            />
            <div className="range-limits"><span>£0</span><span>£24 per hour</span></div>
          </div>
        ) : (
          <div className="component-sliders">
            {scenario.labour_components.map((component) => {
              const enabled = activeBoundary?.included_components.includes(component.component_id) ?? false
              const inputId = `rate-${component.component_id}`
              return (
                <div className={`slider-control ${!enabled ? 'disabled' : ''}`} key={component.component_id}>
                  <div className="slider-label">
                    <label htmlFor={inputId}>{component.label}</label>
                    <output htmlFor={inputId}>£{componentRates[component.component_id]}/h</output>
                  </div>
                  <input
                    id={inputId}
                    type="range"
                    min="0"
                    max="24"
                    step="1"
                    disabled={!enabled}
                    value={componentRates[component.component_id]}
                    onChange={(event) => onComponentRatesChange({ ...componentRates, [component.component_id]: event.target.value })}
                  />
                </div>
              )
            })}
          </div>
        )}
      </fieldset>

      <div className="control-note">
        <span className="gold-dot" aria-hidden="true" />
        <p><strong>All coefficients are synthetic.</strong> Unknown genealogies remain open; they are never silently set to zero.</p>
      </div>
    </aside>
  )
}
