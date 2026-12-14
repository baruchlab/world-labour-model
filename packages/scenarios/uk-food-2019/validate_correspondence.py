#!/usr/bin/env python3
"""Validate and export the synthetic UK 2019 correspondence scenarios.

Uses only the Python standard library. All inputs are synthetic; no empirical
UK labour or price estimate is produced.
"""

from __future__ import annotations

import csv
import json
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).resolve().parent
INPUT = HERE / "correspondence-scenarios.json"
OUTPUT = HERE / "correspondence-results.csv"


def main() -> None:
    data = json.loads(INPUT.read_text(encoding="utf-8"))
    assert data["status"] == "synthetic"
    assert data["empirical_data_imported"] is False
    assert data["actual_hours_immutable"] is True
    assert data["observed_anchors"] == []

    components = {c["component_id"]: c for c in data["labour_components"]}
    rules = {r["rule_id"]: r for r in data["correspondence_rules"]}
    techniques = {t["technique_id"]: t for t in data["reproduction_techniques"]}
    expected = data["expected_results"]

    assert len(components) == len(data["labour_components"])
    assert len(rules) == len(data["correspondence_rules"])
    for component in components.values():
        assert component["source_status"] == "synthetic"
        for field in ("basis", "state", "activity_role", "value_status"):
            assert component[field]

    def hours(ids: list[str]) -> Decimal:
        return sum((Decimal(components[c]["hours"]) for c in ids), Decimal(0))

    def money(rule: dict, ids: list[str]) -> Decimal:
        if rule["rule_type"] == "uniform":
            return hours(ids) * Decimal(rule["rates_gbp_per_hour"]["all"])
        assert rule["rule_type"] == "component_specific"
        return sum(
            (Decimal(components[c]["hours"]) * Decimal(rule["rates_gbp_per_hour"][c]) for c in ids),
            Decimal(0),
        )

    rows: list[dict[str, str]] = []
    for rule_id, expected_result in expected["same_labour"].items():
        rule = rules[rule_id]
        ids = rule["included_components"]
        h = hours(ids)
        m = money(rule, ids)
        assert h == Decimal(expected_result["hours"])
        assert m == Decimal(expected_result["money"])
        assert m == money(rule, ids)  # Deterministic and does not alter inputs.
        rows.append({
            "series": "same_labour", "case_id": rule_id, "labour_basis": "actual",
            "hours": str(h), "money": str(m), "money_kind": "derived_synthetic_equivalent",
            "source_status": "synthetic",
        })

    boundary_rule = rules["boundary_demo"]
    rate = Decimal(boundary_rule["rates_gbp_per_hour"]["all"])
    seen: set[str] = set()
    for boundary, expected_result in zip(boundary_rule["boundaries"], expected["boundary"], strict=True):
        ids = boundary["included_components"]
        assert len(ids) == len(set(ids))
        assert seen.issubset(set(ids))
        seen = set(ids)
        h = hours(ids)
        m = h * rate
        assert boundary["boundary_id"] == expected_result["boundary_id"]
        assert h == Decimal(expected_result["hours"])
        assert m == Decimal(expected_result["money"])
        rows.append({
            "series": "boundary", "case_id": boundary["boundary_id"], "labour_basis": "actual",
            "hours": str(h), "money": str(m), "money_kind": "derived_synthetic_equivalent",
            "source_status": "synthetic",
        })

    actual_rule = rules["actual_global_demo"]
    actual_hours = hours(actual_rule["included_components"])
    actual_money = money(actual_rule, actual_rule["included_components"])
    reproduction_expected = expected["reproduction"]
    assert actual_hours == Decimal(reproduction_expected["actual_hours"])
    assert actual_money == Decimal(reproduction_expected["actual_money"])
    rows.append({
        "series": "reproduction", "case_id": "actual_global_demo", "labour_basis": "actual",
        "hours": str(actual_hours), "money": str(actual_money),
        "money_kind": "derived_synthetic_equivalent", "source_status": "synthetic",
    })
    for technique_id in ("reproduction_r1", "reproduction_r2"):
        technique = techniques[technique_id]
        h = Decimal(technique["hours"])
        m = h * Decimal(technique["rate_gbp_per_hour"])
        assert technique["basis"] == "reproduction"
        assert h == Decimal(reproduction_expected[f"{technique_id}_hours"])
        assert m == Decimal(reproduction_expected[f"{technique_id}_money"])
        assert actual_hours == Decimal(reproduction_expected["actual_hours"])
        rows.append({
            "series": "reproduction", "case_id": technique_id, "labour_basis": "reproduction",
            "hours": str(h), "money": str(m), "money_kind": "derived_synthetic_equivalent",
            "source_status": "synthetic",
        })

    bridge = data["market_price_bridge"]
    price = Decimal(bridge["observed_price_within_synthetic_world"])
    component_total = sum((Decimal(c["money"]) for c in bridge["price_components"]), Decimal(0))
    labour_money = money(actual_rule, actual_rule["included_components"])
    gap = price - labour_money
    bridge_expected = expected["price_bridge"]
    assert component_total == price == Decimal(bridge_expected["price"])
    assert labour_money == Decimal(bridge_expected["labour_money"])
    assert gap == Decimal(bridge_expected["gap"])
    for case_id, value, kind in (
        ("purchasers_price", price, "synthetic_market_price"),
        ("labour_equivalent", labour_money, "derived_synthetic_equivalent"),
        ("correspondence_gap", gap, "derived_synthetic_deviation"),
    ):
        rows.append({
            "series": "price_bridge", "case_id": case_id, "labour_basis": "actual",
            "hours": str(actual_hours), "money": str(value), "money_kind": kind,
            "source_status": "synthetic",
        })

    snapshots = data["claims_snapshots"]
    assert len(snapshots) == 2
    t0, t1 = snapshots
    production_t0 = money(rules[t0["labour_rule_id"]], rules[t0["labour_rule_id"]]["included_components"])
    production_t1 = money(rules[t1["labour_rule_id"]], rules[t1["labour_rule_id"]]["included_components"])
    debt_delta = Decimal(t1["debt_claim"]) - Decimal(t0["debt_claim"])
    asset_delta = Decimal(t1["asset_valuation"]) - Decimal(t0["asset_valuation"])
    claims_expected = expected["claims"]
    assert actual_hours == Decimal(claims_expected["labour_hours"])
    assert production_t0 == production_t1 == Decimal(claims_expected["production_money"])
    assert production_t1 - production_t0 == Decimal(claims_expected["production_delta"])
    assert debt_delta == Decimal(claims_expected["debt_delta"])
    assert asset_delta == Decimal(claims_expected["asset_delta"])
    for snapshot in snapshots:
        for case_id, key, kind in (
            ("production", None, "derived_synthetic_equivalent"),
            ("debt", "debt_claim", "synthetic_claim"),
            ("asset", "asset_valuation", "synthetic_valuation"),
        ):
            value = production_t0 if key is None else Decimal(snapshot[key])
            rows.append({
                "series": "claims", "case_id": f"{snapshot['snapshot_id']}_{case_id}",
                "labour_basis": "actual", "hours": str(actual_hours), "money": str(value),
                "money_kind": kind, "source_status": "synthetic",
            })

    with OUTPUT.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)

    print(f"Validated {len(rows)} derived display rows.")
    print("All five scenario families reconcile exactly; actual hours remain immutable.")
    print(f"Wrote {OUTPUT.name}")


if __name__ == "__main__":
    main()
