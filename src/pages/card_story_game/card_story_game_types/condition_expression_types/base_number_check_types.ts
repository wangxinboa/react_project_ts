import type { NumberExpression } from "../formula_types.ts";

/** 数值比较符。 */
export const NumberComparator = {
	GT: "gt",
	GTE: "gte",
	LT: "lt",
	LTE: "lte",
	EQ: "eq",
} as const;

export type NumberComparator = (typeof NumberComparator)[keyof typeof NumberComparator];

/** 单个数值比较条件。 */
export interface BaseNumberCheck {
	comparator: NumberComparator;
	value: NumberExpression;
}
