import type { BaseNumberCheck, ConditionExpression } from "../../../../../../../card_story_game_types/index.ts";

export const ConditionAttributeCardRefListMatchMode = {
	NONE: "none",
	COMPARISONS_ONLY: "comparisonsOnly",
	CONDITION_ONLY: "conditionOnly",
	BOTH: "both",
} as const;

export type ConditionAttributeCardRefListMatchMode = (typeof ConditionAttributeCardRefListMatchMode)[keyof typeof ConditionAttributeCardRefListMatchMode];

export function getConditionAttributeCardRefListMatchMode(
	condition: ConditionExpression | undefined,
	comparisons: BaseNumberCheck[],
): ConditionAttributeCardRefListMatchMode {
	const hasCondition = Boolean(condition);
	const hasComparisons = comparisons.length > 0;

	if (hasCondition && hasComparisons) return ConditionAttributeCardRefListMatchMode.BOTH;
	if (hasComparisons) return ConditionAttributeCardRefListMatchMode.COMPARISONS_ONLY;
	if (hasCondition) return ConditionAttributeCardRefListMatchMode.CONDITION_ONLY;
	return ConditionAttributeCardRefListMatchMode.NONE;
}
