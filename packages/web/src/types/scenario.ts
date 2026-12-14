export type LabourBasis = 'actual' | 'reproduction'
export type RuleType = 'uniform' | 'uniform_by_boundary' | 'component_specific'

export interface LabourComponent {
  component_id: string
  label: string
  hours: string
  basis: LabourBasis
  state: string
  activity_role: string
  value_status: string
  source_status: string
}

export interface LabourBoundary {
  boundary_id: string
  label: string
  included_components: string[]
}

export interface CorrespondenceRule {
  rule_id: string
  label: string
  rule_type: RuleType
  included_components?: string[]
  rates_gbp_per_hour: Record<string, string>
  boundaries?: LabourBoundary[]
  source_status: string
}

export interface ReproductionTechnique {
  technique_id: string
  label: string
  hours: string
  basis: 'reproduction'
  source_status: string
  rate_gbp_per_hour: string
}

export interface PriceComponent {
  component_id: string
  label: string
  money: string
}

export interface ClaimsSnapshot {
  snapshot_id: string
  label: string
  source_status: string
  labour_rule_id: string
  debt_claim: string
  asset_valuation: string
}

export interface Scenario {
  schema_version: string
  scenario_id: string
  base_scenario_id: string
  title: string
  period: string
  status: string
  empirical_data_imported: boolean
  unit_definition: string
  currency: string
  monetary_label: string
  actual_hours_immutable: boolean
  observed_anchors: unknown[]
  labour_components: LabourComponent[]
  correspondence_rules: CorrespondenceRule[]
  reproduction_techniques: ReproductionTechnique[]
  market_price_bridge: {
    bridge_id: string
    source_status: string
    price_basis: string
    observed_price_within_synthetic_world: string
    price_components: PriceComponent[]
    labour_rule_id: string
  }
  claims_snapshots: ClaimsSnapshot[]
  expected_results: Record<string, unknown>
}

export interface AccountResult {
  hours: import('decimal.js').Decimal
  money: import('decimal.js').Decimal
  included: LabourComponent[]
  formula: string
  terms: Array<{ component: LabourComponent; rate: import('decimal.js').Decimal; money: import('decimal.js').Decimal }>
}
