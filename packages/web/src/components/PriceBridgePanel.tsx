import Decimal from 'decimal.js'
import { ArrowRight } from 'lucide-react'
import { formatHours, formatMoney } from '../lib/correspondence'
import type { AccountResult, Scenario } from '../types/scenario'

interface PriceBridgePanelProps {
  scenario: Scenario
  account: AccountResult
}

export function PriceBridgePanel({ scenario, account }: PriceBridgePanelProps) {
  const bridge = scenario.market_price_bridge
  const price = new Decimal(bridge.observed_price_within_synthetic_world)
  const gap = price.minus(account.money)

  return (
    <section className="stage" aria-label="Market price bridge">
      <div className="stage-heading">
        <div>
          <span className="section-label">PRICE BRIDGE</span>
          <h2>Make the monetary discrepancy visible.</h2>
        </div>
        <span className="synthetic-badge">SAME BASKET · SAME £ UNIT</span>
      </div>

      <div className="price-triad">
        <div><span>SYNTHETIC PURCHASERS’ PRICE</span><strong>{formatMoney(price)}</strong></div>
        <div><span>MONETARY LABOUR EQUIVALENT</span><strong data-testid="price-labour-equivalent">{formatMoney(account.money)}</strong></div>
        <div className="gap-value"><span>CORRESPONDENCE GAP</span><strong data-testid="correspondence-gap">{formatMoney(gap)}</strong></div>
      </div>

      <div className="visual-block">
        <div className="visual-title">
          <div><span className="section-label">PRICE FORMATION</span><h3>What makes up the £160 price?</h3></div>
          <span className="unit-note">Unit: synthetic £</span>
        </div>
        <div className="price-bar" role="img" aria-label="Synthetic purchasers price: basic 112, transport 16, retail margin 24, taxes 8 pounds">
          {bridge.price_components.map((component, index) => (
            <span
              key={component.component_id}
              className={`price-segment price-${index}`}
              style={{ width: `${new Decimal(component.money).div(price).times(100).toNumber()}%` }}
            />
          ))}
        </div>
        <div className="price-component-list">
          {bridge.price_components.map((component, index) => (
            <div key={component.component_id}>
              <span><i className={`legend-swatch price-${index}`} />{component.label}</span>
              <strong>£{component.money}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="bridge-flow" aria-label="Price and labour comparison">
        <div className="flow-account money-flow">
          <span>MONETARY ACCOUNT</span>
          <strong>{formatMoney(price)}</strong>
          <p>Purchasers’ price within the synthetic scenario</p>
        </div>
        <ArrowRight size={24} aria-hidden="true" />
        <div className="flow-account labour-flow">
          <span>LABOUR ACCOUNT</span>
          <strong>{formatHours(account.hours)}</strong>
          <p>Actual labour inside the selected genealogy</p>
        </div>
        <ArrowRight size={24} aria-hidden="true" />
        <div className="flow-account money-flow">
          <span>DECLARED CORRESPONDENCE</span>
          <strong>{formatMoney(account.money)}</strong>
          <p>Labour hours translated by the active coefficient</p>
        </div>
      </div>

      <div className="formula-block prominent-formula">
        <span className="section-label">COMPATIBLE MONETARY SUBTRACTION</span>
        <code data-testid="price-formula">D = £{price.toString()} − £{account.money.toString()} = {formatMoney(gap)}</code>
        <p>Both operands are monetary quantities for the same reference basket. No hour is subtracted from a pound.</p>
      </div>

      <div className="interpretation-block">
        <span className="section-label">INTERPRETATION</span>
        <h3>A discrepancy to investigate, not a residual to name.</h3>
        <p>The gap can indicate unequal exchange and support estimates of labour transfer when the labour boundary, monetary correspondence, and transfer mechanism are made explicit. This is central to analysing the difference between what people contribute and what they receive.</p>
        <p className="open-gap">No empirical price anchor has been imported. This demonstration does not report an observed UK market price or an estimated empirical transfer.</p>
      </div>
    </section>
  )
}
