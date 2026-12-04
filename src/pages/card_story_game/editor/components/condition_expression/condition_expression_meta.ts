import { NumberComparator } from "../../../card_story_game_types/index.ts";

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
