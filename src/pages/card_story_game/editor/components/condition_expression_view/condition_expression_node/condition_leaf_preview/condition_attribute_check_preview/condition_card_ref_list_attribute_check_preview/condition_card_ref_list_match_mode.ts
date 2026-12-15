import type { BaseNumberCheck, ConditionExpression } from "../../../../../../../card_story_game_types/index.ts";

export const CardRefListMatchMode = {
	NONE: "none",
	COMPARISONS_ONLY: "comparisonsOnly",
	CONDITION_ONLY: "conditionOnly",
	BOTH: "both",
} as const;

export type CardRefListMatchMode = (typeof CardRefListMatchMode)[keyof typeof CardRefListMatchMode];

export function getCardRefListMatchMode(
	condition: ConditionExpression | undefined,
	comparisons: BaseNumberCheck[],
): CardRefListMatchMode {
	const hasCondition = Boolean(condition);
	const hasComparisons = comparisons.length > 0;

	if (hasCondition && hasComparisons) return CardRefListMatchMode.BOTH;
	if (hasComparisons) return CardRefListMatchMode.COMPARISONS_ONLY;
	if (hasCondition) return CardRefListMatchMode.CONDITION_ONLY;
	return CardRefListMatchMode.NONE;
}
