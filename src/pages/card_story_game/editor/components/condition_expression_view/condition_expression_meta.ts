import { ConditionGroupKind, ConditionNotKind, NumberComparator } from "../../../card_story_game_types/index.ts";

export const NumberComparatorLabel: Record<NumberComparator, string> = {
	[NumberComparator.GT]: ">",
	[NumberComparator.GTE]: "≥",
	[NumberComparator.LT]: "<",
	[NumberComparator.LTE]: "≤",
	[NumberComparator.EQ]: "=",
};

export const NumberComparatorOptions = [
	{ value: NumberComparator.GT, label: NumberComparatorLabel[NumberComparator.GT] },
	{ value: NumberComparator.GTE, label: NumberComparatorLabel[NumberComparator.GTE] },
	{ value: NumberComparator.LT, label: NumberComparatorLabel[NumberComparator.LT] },
	{ value: NumberComparator.LTE, label: NumberComparatorLabel[NumberComparator.LTE] },
	{ value: NumberComparator.EQ, label: NumberComparatorLabel[NumberComparator.EQ] },
] as const;

export const ConditionKind = {
	CONDITION: "condition",
	AND: ConditionGroupKind.AND,
	OR: ConditionGroupKind.OR,
	NOT: ConditionNotKind.NOT,
} as const;

export type ConditionKind = (typeof ConditionKind)[keyof typeof ConditionKind];

export const ConditionKindLabel: Record<ConditionKind, string> = {
	[ConditionKind.CONDITION]: "普通",
	[ConditionKind.AND]: "AND",
	[ConditionKind.OR]: "OR",
	[ConditionKind.NOT]: "NOT",
};

export const ConditionKindOptions = [
	{ value: ConditionKind.CONDITION, label: ConditionKindLabel[ConditionKind.CONDITION] },
	{ value: ConditionKind.AND, label: ConditionKindLabel[ConditionKind.AND] },
	{ value: ConditionKind.OR, label: ConditionKindLabel[ConditionKind.OR] },
	{ value: ConditionKind.NOT, label: ConditionKindLabel[ConditionKind.NOT] },
] as const;
