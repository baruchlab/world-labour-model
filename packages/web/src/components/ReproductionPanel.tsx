import Decimal from 'decimal.js'
import { ArrowRightLeft, LockKeyhole } from 'lucide-react'
import { calculateFixedRule, formatHours, formatMoney } from '../lib/correspondence'
import type { Scenario } from '../types/scenario'

interface ReproductionPanelProps {
  scenario: Scenario
  techniqueId: string
  onTechniqueChange: (id: string) => void
}

export function ReproductionPanel({ scenario, techniqueId, onTechniqueChange }: ReproductionPanelProps) {
  const actual = calculateFixedRule(scenario, 'actual_global_demo')
  const technique = scenario.reproduction_techniques.find((item) => item.technique_id === techniqueId)
    ?? scenario.reproduction_techniques[0]
  const reproductionMoney = new Decimal(technique.hours).times(technique.rate_gbp_per_hour)

  return (
    <>
      <aside className="control-rail" aria-label="Reproduction technique controls">
        <div className="control-heading">
          <div><span className="section-label">SEPARATE ASSESSMENT</span><h2>Change the technique</h2></div>
        </div>
        <fieldset className="control-group">
          <legend>Reproduction technique</legend>
          <p className="control-help">Estimate the labour a technique requires today while preserving the hours actually performed.</p>
          <div className="boundary-list technique-list">
            {scenario.reproduction_techniques.map((item) => (
              <label className={`boundary-option ${techniqueId === item.technique_id ? 'selected' : ''}`} key={item.technique_id}>
                <input type="radio" name="reproduction-technique" checked={techniqueId === item.technique_id} onChange={() => onTechniqueChange(item.technique_id)} />
                <span className="radio-mark" aria-hidden="true" />
                <span className="boundary-copy"><strong>{item.technique_id === 'reproduction_r1' ? 'Technique R1' : 'Technique R2'}</strong><span>{item.hours} reproduction hours at £{item.rate_gbp_per_hour}/h</span></span>
                <span className="boundary-hours">{item.hours} h</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="control-note">
          <ArrowRightLeft size={18} aria-hidden="true" />
          <p><strong>Different bases, different questions.</strong> Actual hours record history. Reproduction hours assess a technique.</p>
        </div>
      </aside>

      <section className="stage" aria-label="Actual and reproduction labour comparison">
        <div className="stage-heading">
          <div><span className="section-label">ACTUAL / REPRODUCTION</span><h2>History and current technique answer different questions.</h2></div>
          <span className="synthetic-badge">TWO LABOUR BASES · DISPLAYED SEPARATELY</span>
        </div>

        <div className="basis-comparison">
          <div className="basis-column actual-basis">
            <span className="section-label">ACTUAL GENEALOGY</span>
            <h3>Global production labour</h3>
            <strong data-testid="actual-reproduction-hours">{formatHours(actual.hours)}</strong>
            <span className="basis-money">{formatMoney(actual.money)} at £12/h</span>
            <dl>
              <div><dt>Basis</dt><dd>Actual</dd></div>
              <div><dt>Status</dt><dd>Immutable history</dd></div>
              <div><dt>Components</dt><dd>UK direct + stored + offshore</dd></div>
            </dl>
          </div>
          <div className="basis-divider"><span>DISTINCT BASES</span><strong>↔</strong><span>COMPARE SEPARATELY</span></div>
          <div className="basis-column reproduction-basis">
            <span className="section-label">CURRENT ASSESSMENT</span>
            <h3>{technique.label}</h3>
            <strong data-testid="reproduction-hours">{formatHours(new Decimal(technique.hours))}</strong>
            <span className="basis-money" data-testid="reproduction-money">{formatMoney(reproductionMoney)} at £{technique.rate_gbp_per_hour}/h</span>
            <dl>
              <div><dt>Basis</dt><dd>Reproduction</dd></div>
              <div><dt>Status</dt><dd>Synthetic assessment</dd></div>
              <div><dt>Technique</dt><dd>{technique.technique_id}</dd></div>
            </dl>
          </div>
        </div>

        <div className="formula-block prominent-formula">
          <span className="section-label">REPRODUCTION DERIVATION</span>
          <code data-testid="reproduction-formula">M<sub>R</sub> = {technique.hours} reproduction h × £{technique.rate_gbp_per_hour}/h = {formatMoney(reproductionMoney)}</code>
          <p>The actual genealogy holds at 9 h and £108 under its declared correspondence while R1 and R2 assess reproduction time.</p>
        </div>

        <div className="immutable-note">
          <LockKeyhole size={18} aria-hidden="true" />
          <p><strong>9 actual hours remain 9 actual hours.</strong> R1 and R2 assess reproduction time while the event record and actual genealogy stay fixed.</p>
        </div>
      </section>
    </>
  )
}
