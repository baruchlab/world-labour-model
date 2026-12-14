import { useMemo, useRef, useState } from 'react'
import { BookOpen, Download, X } from 'lucide-react'
import scenarioData from './data/correspondence-scenarios.json'
import { AccountControls } from './components/AccountControls'
import { CorrespondencePanel } from './components/CorrespondencePanel'
import { PriceBridgePanel } from './components/PriceBridgePanel'
import { ReproductionPanel } from './components/ReproductionPanel'
import { ClaimsPanel, type ClaimPosition } from './components/ClaimsPanel'
import { calculateAccount, defaultComponentRates } from './lib/correspondence'
import type { Scenario } from './types/scenario'
import './App.css'

const scenario = scenarioData as unknown as Scenario

type View = 'correspondence' | 'reproduction' | 'price' | 'claims'

const VIEWS: Array<{ id: View; label: string }> = [
  { id: 'correspondence', label: 'Correspondence' },
  { id: 'reproduction', label: 'Actual / reproduction' },
  { id: 'price', label: 'Price bridge' },
  { id: 'claims', label: 'Claims overlay' },
]

export default function App() {
  const [activeView, setActiveView] = useState<View>('correspondence')
  const [boundaryId, setBoundaryId] = useState('global')
  const [ruleId, setRuleId] = useState('boundary_demo')
  const [uniformRate, setUniformRate] = useState('12')
  const [componentRates, setComponentRates] = useState<Record<string, string>>(() => defaultComponentRates(scenario))
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null)
  const [techniqueId, setTechniqueId] = useState('reproduction_r1')
  const [claimPosition, setClaimPosition] = useState<ClaimPosition>('delta')
  const aboutDialog = useRef<HTMLDialogElement>(null)

  const account = useMemo(
    () => calculateAccount(scenario, boundaryId, ruleId, uniformRate, componentRates),
    [boundaryId, ruleId, uniformRate, componentRates],
  )

  function resetControls() {
    setBoundaryId('global')
    setRuleId('boundary_demo')
    setUniformRate('12')
    setComponentRates(defaultComponentRates(scenario))
    setSelectedComponentId(null)
  }

  function exportAccount() {
    const payload = {
      scenario_id: scenario.scenario_id,
      base_scenario_id: scenario.base_scenario_id,
      source_status: 'synthetic',
      empirical_data_imported: scenario.empirical_data_imported,
      object: scenario.unit_definition,
      period: scenario.period,
      boundary_id: boundaryId,
      correspondence_rule_id: ruleId,
      labour_basis: 'actual',
      labour_hours: account.hours.toString(),
      monetary_equivalent_gbp: account.money.toString(),
      derivation: account.formula,
      included_components: account.included.map((item) => item.component_id),
      coefficient_parameters: ruleId === 'differentiated_exclusion' ? componentRates : { all: uniformRate },
      actual_hours_immutable: scenario.actual_hours_immutable,
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `uk-2019-${boundaryId}-${ruleId}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const controls = (
    <AccountControls
      scenario={scenario}
      boundaryId={boundaryId}
      ruleId={ruleId}
      uniformRate={uniformRate}
      componentRates={componentRates}
      onBoundaryChange={setBoundaryId}
      onRuleChange={setRuleId}
      onUniformRateChange={setUniformRate}
      onComponentRatesChange={setComponentRates}
      onReset={resetControls}
    />
  )

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#main-content" aria-label="World Labour Model — main content">
          <span className="brand-mark" aria-hidden="true"><i /><i /></span>
          <span>WORLD LABOUR MODEL</span>
        </a>
        <div className="topbar-actions">
          <span className="scenario-chip"><i aria-hidden="true" />UK · 2019 · SYNTHETIC</span>
          {(activeView === 'correspondence' || activeView === 'price') && (
            <button className="secondary-button export-button" type="button" onClick={exportAccount}>
              <Download size={17} aria-hidden="true" />Export account
            </button>
          )}
          <button className="secondary-button" type="button" onClick={() => aboutDialog.current?.showModal()}>
            <BookOpen size={17} aria-hidden="true" />About
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="intro" aria-labelledby="page-title">
          <div>
            <span className="section-label">UK 2019 FOOD STUDY · SYNTHETIC CORRESPONDENCE</span>
            <h1 id="page-title">What does the price of food account for?</h1>
          </div>
          <p>Compare one synthetic £160 household food basket with the actual labour behind it: 2 hours of UK direct work, 3 hours of stored labour transferred, 4 hours of offshore direct work, and—when the boundary is extended—5 hours of reproductive labour. Change the £/hour correspondence to compare those hours with monetary equivalents, the purchasers’ price, and separate financial claims.</p>
        </section>

        <nav className="view-tabs" aria-label="Instrument views" role="tablist">
          {VIEWS.map((view) => (
            <button
              key={view.id}
              id={`tab-${view.id}`}
              type="button"
              role="tab"
              aria-selected={activeView === view.id}
              aria-controls={`panel-${view.id}`}
              className={activeView === view.id ? 'active' : ''}
              onClick={() => setActiveView(view.id)}
            >
              {view.label}
            </button>
          ))}
        </nav>

        <div className="workbench" id={`panel-${activeView}`} role="tabpanel" aria-labelledby={`tab-${activeView}`}>
          {(activeView === 'correspondence' || activeView === 'price') && controls}
          {activeView === 'correspondence' && (
            <CorrespondencePanel
              scenario={scenario}
              account={account}
              boundaryId={boundaryId}
              selectedComponentId={selectedComponentId}
              onSelectComponent={setSelectedComponentId}
            />
          )}
          {activeView === 'price' && <PriceBridgePanel scenario={scenario} account={account} />}
          {activeView === 'reproduction' && <ReproductionPanel scenario={scenario} techniqueId={techniqueId} onTechniqueChange={setTechniqueId} />}
          {activeView === 'claims' && <ClaimsPanel scenario={scenario} position={claimPosition} onPositionChange={setClaimPosition} />}
        </div>
      </main>

      <footer className="footer">
        <p><strong>One synthetic reference food basket.</strong> No empirical dataset imported. No live observation. No historical time axis.</p>
        <span>Actual hours immutable · Provenance visible · Units separate</span>
      </footer>

      <dialog
        ref={aboutDialog}
        className="about-dialog"
        aria-labelledby="about-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="dialog-content">
          <button className="icon-button dialog-close" type="button" onClick={() => aboutDialog.current?.close()} aria-label="Close about dialog"><X size={20} /></button>
          <span className="section-label">ABOUT THIS INSTRUMENT</span>
          <h2 id="about-title">A correspondence layer, not a universal conversion.</h2>
          <p>This prototype explores how monetary quantities correspond to actual human labour under explicit theoretical and accounting choices. It does not treat actual hours, by themselves, as Marxian value.</p>
          <h3>What you can inspect</h3>
          <ul>
            <li>Four nested labour boundaries, from UK direct labour to extended social reproduction.</li>
            <li>Uniform and component-specific synthetic monetary coefficients.</li>
            <li>Separate actual and reproduction-time assessments.</li>
            <li>A monetary price bridge and a distinct legal/financial claims overlay.</li>
          </ul>
          <h3>Provenance</h3>
          <dl className="about-meta">
            <div><dt>Scenario</dt><dd>{scenario.scenario_id}</dd></div>
            <div><dt>Source status</dt><dd>Synthetic throughout</dd></div>
            <div><dt>Empirical anchors</dt><dd>None imported</dd></div>
            <div><dt>Canonical input</dt><dd>packages/scenarios/uk-food-2019/correspondence-scenarios.json</dd></div>
          </dl>
          <p className="dialog-note">Every £ value, hour quantity, coefficient, and claim shown here belongs to the synthetic demonstration. Nothing is presented as an observed empirical UK labour-value estimate.</p>
        </div>
      </dialog>
    </div>
  )
}
