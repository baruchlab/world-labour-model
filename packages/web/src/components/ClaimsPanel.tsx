import Decimal from 'decimal.js'
import { Scale } from 'lucide-react'
import { calculateFixedRule, formatHours, formatMoney } from '../lib/correspondence'
import type { Scenario } from '../types/scenario'

export type ClaimPosition = 't0' | 't1' | 'delta'

interface ClaimsPanelProps {
  scenario: Scenario
  position: ClaimPosition
  onPositionChange: (position: ClaimPosition) => void
}

export function ClaimsPanel({ scenario, position, onPositionChange }: ClaimsPanelProps) {
  const actual = calculateFixedRule(scenario, 'actual_global_demo')
  const [t0, t1] = scenario.claims_snapshots
  const debtDelta = new Decimal(t1.debt_claim).minus(t0.debt_claim)
  const assetDelta = new Decimal(t1.asset_valuation).minus(t0.asset_valuation)
  const debt = position === 't0' ? new Decimal(t0.debt_claim) : position === 't1' ? new Decimal(t1.debt_claim) : debtDelta
  const assets = position === 't0' ? new Decimal(t0.asset_valuation) : position === 't1' ? new Decimal(t1.asset_valuation) : assetDelta
  const scale = position === 'delta' ? new Decimal(60) : new Decimal(260)
  const positionLabel = position === 'delta' ? 'Change between positions' : position === 't0' ? 'Position T0' : 'Position T1'

  return (
    <>
      <aside className="control-rail" aria-label="Claims position controls">
        <div className="control-heading">
          <div><span className="section-label">CLAIMS OVERLAY</span><h2>Choose a position</h2></div>
        </div>
        <fieldset className="control-group">
          <legend>Synthetic claim position</legend>
          <p className="control-help">T0 and T1 are scenario positions, not observed dates or a historical time series.</p>
          <div className="boundary-list">
            {([
              ['t0', 'Position T0', 'Debt £60 · assets £200'],
              ['t1', 'Position T1', 'Debt £85 · assets £260'],
              ['delta', 'Change', 'Debt +£25 · assets +£60'],
            ] as const).map(([id, label, copy]) => (
              <label className={`boundary-option ${position === id ? 'selected' : ''}`} key={id}>
                <input type="radio" name="claim-position" checked={position === id} onChange={() => onPositionChange(id)} />
                <span className="radio-mark" aria-hidden="true" />
                <span className="boundary-copy"><strong>{label}</strong><span>{copy}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="control-note claims-note">
          <Scale size={18} aria-hidden="true" />
          <p><strong>Claims are enforceable rights.</strong> Their administration and enforcement may require labour, recorded through separate labour events.</p>
        </div>
      </aside>

      <section className="stage" aria-label="Claims and production comparison">
        <div className="stage-heading">
          <div><span className="section-label">CLAIMS / PRODUCTION</span><h2>Asset values can rise while production stays fixed.</h2></div>
          <span className="synthetic-badge">NO INVENTED TIME AXIS</span>
        </div>

        <div className="quantity-pair fixed-production">
          <div className="quantity labour-quantity"><span>ACTUAL GLOBAL LABOUR</span><strong>{formatHours(actual.hours)}</strong><small>Unchanged between T0 and T1</small></div>
          <div className="quantity money-quantity"><span>PRODUCTION EQUIVALENT</span><strong>{formatMoney(actual.money)}</strong><small>Change: £0 · no new production inferred</small></div>
        </div>

        <div className="claims-visual">
          <div className="visual-title">
            <div><span className="section-label">LEGAL & FINANCIAL CLAIMS</span><h3>{positionLabel}</h3></div>
            <span className="unit-note">Unit: synthetic £ · violet</span>
          </div>
          <div className="claim-row">
            <div><span>Debt claim</span><strong data-testid="claim-debt">{formatMoney(debt)}</strong></div>
            <div className="claim-track"><span style={{ width: `${debt.abs().div(scale).times(100).toNumber()}%` }} /></div>
            <small>{position === 'delta' ? 'Change from T0 to T1' : `Recorded claim at ${positionLabel}`}</small>
          </div>
          <div className="claim-row">
            <div><span>Asset valuation</span><strong data-testid="claim-asset">{formatMoney(assets)}</strong></div>
            <div className="claim-track"><span style={{ width: `${assets.abs().div(scale).times(100).toNumber()}%` }} /></div>
            <small>Capitalised valuation, not embodied labour</small>
          </div>
        </div>

        <div className="claims-table-wrap">
          <table className="claims-table">
            <caption>Production and claims held in separate accounts</caption>
            <thead><tr><th>Account</th><th>T0</th><th>T1</th><th>Change</th></tr></thead>
            <tbody>
              <tr><th>Actual labour</th><td>9 h</td><td>9 h</td><td>0 h</td></tr>
              <tr><th>Production equivalent</th><td>£108</td><td>£108</td><td data-testid="production-delta">£0</td></tr>
              <tr><th>Debt claim</th><td>£60</td><td>£85</td><td>+£25</td></tr>
              <tr><th>Asset valuation</th><td>£200</td><td>£260</td><td>+£60</td></tr>
            </tbody>
          </table>
        </div>

        <div className="formula-block prominent-formula">
          <span className="section-label">CLAIMS RECONCILIATION</span>
          <code>Δdebt = £85 − £60 = £25 &nbsp; · &nbsp; Δassets = £260 − £200 = £60 &nbsp; · &nbsp; Δproduction = £0</code>
          <p>Debt and asset valuations are never added to production or converted directly into labour hours.</p>
        </div>
      </section>
    </>
  )
}
