import Decimal from "decimal.js";
import { z } from "zod";

const HourDecimal = Decimal.clone({ precision: 64 });

export const decimalStringSchema = z
  .string()
  .max(128)
  .regex(
    /^(0|[1-9]\d*)(\.\d+)?$/,
    "Expected a non-negative decimal string without exponent notation or leading zeroes",
  );

export const positiveDecimalStringSchema = decimalStringSchema.refine(
  (value) => new HourDecimal(value).greaterThan(0),
  "Expected a quantity greater than zero",
);

export const labourBasisSchema = z.enum([
  "actual",
  "reproduction",
  "required",
  "avoided",
  "claimed",
]);

export const labourStateSchema = z.enum([
  "living",
  "stored_remaining",
  "stored_transferred",
  "consumed",
  "scrapped",
  "not_applicable",
]);

export const activityRoleSchema = z.enum([
  "direct_production",
  "enabling",
  "maintenance",
  "care_reproduction",
  "administration_enforcement",
  "circulation",
  "other",
]);

export const valueStatusSchema = z.enum([
  "productive",
  "unproductive",
  "reproductive_extended",
  "undetermined",
]);

export const sourceStatusSchema = z.enum([
  "observed",
  "estimated",
  "synthetic",
  "derived",
]);

export const accountingBoundarySchema = z.enum(["complete", "partial", "open"]);

export const labourQuantitySchema = z
  .object({
    hours: decimalStringSchema,
    unit: z.literal("hour"),
    basis: labourBasisSchema,
    state: labourStateSchema,
    activity_role: activityRoleSchema,
    value_status: valueStatusSchema,
    source_status: sourceStatusSchema,
    boundary: accountingBoundarySchema,
    method_or_source_reference: z.string().min(1),
  })
  .strict();

export const monetaryQuantitySchema = z
  .object({
    amount: decimalStringSchema,
    currency: z.string().length(3).toUpperCase(),
  })
  .strict();

export type LabourBasis = z.infer<typeof labourBasisSchema>;
export type LabourState = z.infer<typeof labourStateSchema>;
export type LabourQuantity = z.infer<typeof labourQuantitySchema>;
export type MonetaryQuantity = z.infer<typeof monetaryQuantitySchema>;

export function sumDecimalStrings(values: readonly string[]): string {
  return values
    .reduce((total, value) => total.plus(new HourDecimal(value)), new HourDecimal(0))
    .toFixed();
}

export function compareDecimalStrings(left: string, right: string): -1 | 0 | 1 {
  const result = new HourDecimal(left).comparedTo(new HourDecimal(right));
  return result === 0 ? 0 : result > 0 ? 1 : -1;
}

export function isDecimalGreaterThan(left: string, right: string): boolean {
  return new HourDecimal(left).greaterThan(new HourDecimal(right));
}

export function subtractDecimalStrings(left: string, right: string): string {
  const result = new HourDecimal(left).minus(new HourDecimal(right));
  if (result.isNegative()) {
    throw new Error(`Decimal subtraction would produce a negative quantity: ${left} - ${right}`);
  }
  return result.toFixed();
}

/**
 * Adds hours only when their accounting basis and state are compatible.
 * Metadata is deliberately not invented for the resulting scalar.
 */
export function addCompatibleLabourHours(
  left: Pick<LabourQuantity, "hours" | "basis" | "state">,
  right: Pick<LabourQuantity, "hours" | "basis" | "state">,
): string {
  if (left.basis !== right.basis || left.state !== right.state) {
    throw new Error(
      `Incompatible labour quantities: ${left.basis}/${left.state} cannot be added to ${right.basis}/${right.state}`,
    );
  }
  return sumDecimalStrings([left.hours, right.hours]);
}
