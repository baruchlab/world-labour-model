import { useMemo, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Download, X } from 'lucide-react'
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
  { id: 'correspondence', label: 'Labour ↔ money' },
  { id: 'reproduction', label: 'Actual / current labour' },
  { id: 'price', label: 'Price gap' },
  { id: 'claims', label: 'Financial claims' },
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
        <a
          className="brand"
          href="https://github.com/baruchlab/world-labour-model#readme"
          target="_blank"
          rel="noreferrer"
          aria-label="World Labour Model — project README on GitHub (opens in new tab)"
        >
          <span className="brand-mark" aria-hidden="true"><i /><i /></span>
          <span>WORLD LABOUR MODEL</span>
        </a>
        <div className="topbar-actions">
          <span className="scenario-chip"><i aria-hidden="true" />UK 2019 · SYNTHETIC CASE</span>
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
            <span className="section-label">A LABOUR-CENTRED COUNTER-MODEL</span>
            <h1 id="page-title">Put labour back at the centre of growth.</h1>
          </div>
          <p>Orthodox economic accounts summarise activity through money. Those summaries obscure material labour, coercion, reproductive work, and claims on future labour. The World Labour Model constructs a parallel account of real activity on Earth and places labour at the centre of economic understanding.</p>
        </section>

        <section className="project-narrative" aria-label="Why the World Labour Model matters">
          <article>
            <span className="narrative-number">01 / THE PROBLEM</span>
            <h2>Money appears transparent while its social content stays obscure.</h2>
            <p>GDP, productivity, and asset values conceal who works, under what conditions, and who holds enforceable claims over output and future labour.</p>
          </article>
          <article>
            <span className="narrative-number">02 / THE COUNTER-MODEL</span>
            <h2>Reconstruct the activity behind the monetary account.</h2>
            <p>We trace living and stored labour, reproductive work, material extraction, coercion, and financial claims across global production. The reckoning is vast; our speculative methods make it systematic and inspectable.</p>
          </article>
          <article>
            <span className="narrative-number">03 / THE CORRESPONDENCE TEST</span>
            <h2>Compare what labour contributes with what money recognises.</h2>
            <p>Declared £/hour correspondences reveal the distance between labour, prices, and incomes. They bring work intensification, new extraction, and expanding claims on future labour into the story of growth.</p>
            <a className="project-link" href="https://github.com/baruchlab/world-labour-model#readme" target="_blank" rel="noreferrer">
              Develop the model with us <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        </section>

        <section className="case-intro" aria-labelledby="case-title">
          <div>
            <span className="section-label">MICRO-EXAMPLE · UK 2019</span>
            <h2 id="case-title">One food basket demonstrates the method.</h2>
          </div>
          <p>Use a synthetic £160 household food basket to change the labour boundary and £/hour correspondence. Compare the resulting monetary equivalent with the price and financial claims, and see whose activity each account recognises.</p>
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
        <p><strong>Synthetic UK 2019 micro-example.</strong> A reproducible demonstration of the labour-centred accounting method.</p>
        <a href="https://github.com/baruchlab/world-labour-model#readme" target="_blank" rel="noreferrer">Project README &amp; development <ArrowUpRight size={14} aria-hidden="true" /></a>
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
          <span className="section-label">ABOUT THE WORLD LABOUR MODEL</span>
          <h2 id="about-title">An account of the activity that makes the economy.</h2>
          <p>Orthodox economic narratives summarise growth, productivity, and wealth in money. This model reconstructs the labour, social reproduction, material conditions, and legal claims behind those summaries. It connects what people contribute with what they receive and what institutions claim from future labour.</p>
          <h3>Why labour correspondences matter</h3>
          <p>A declared £/hour correspondence turns a labour genealogy into a monetary equivalent for comparison with prices, incomes, and claims. Changing the boundary shows whose work enters the account. Changing the coefficient tests the monetary recognition of that work. The resulting gaps guide investigations of unequal exchange, coercion, surplus distribution, and claims on future labour.</p>
          <h3>The UK 2019 micro-example</h3>
          <p>One synthetic £160 household food basket demonstrates the method through UK direct labour, stored labour, offshore labour, and reproductive labour. This small example develops methods for a comprehensive account of real activity on Earth.</p>
          <h3>Development method</h3>
          <p>The project combines event-level labour records, explicit assumptions, source provenance, open genealogies, and reproducible scenarios. Its objective is a labour-centred account of economic reproduction that people can inspect, challenge, and develop.</p>
          <dl className="about-meta">
            <div><dt>Scenario</dt><dd>{scenario.scenario_id}</dd></div>
            <div><dt>Input status</dt><dd>Synthetic demonstration values</dd></div>
            <div><dt>Canonical input</dt><dd>packages/scenarios/uk-food-2019/correspondence-scenarios.json</dd></div>
          </dl>
          <p className="dialog-note">Every value in this micro-example is a declared scenario parameter used to demonstrate the accounting method.</p>
        </div>
      </dialog>
    </div>
  )
}
