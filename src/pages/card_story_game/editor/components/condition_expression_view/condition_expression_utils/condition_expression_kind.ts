import { ConditionNotKind, isCondition } from "../../../../card_story_game_types/index.ts";
import type { ConditionExpression } from "../../../../card_story_game_types/index.ts";
import { ConditionKind } from "./condition_expression_meta.ts";
import type { ConditionKind as ConditionKindType } from "./condition_expression_meta.ts";

/** 获取条件表达式对应的编辑类型。 */
export function getConditionKind(expression: ConditionExpression): ConditionKindType {
	if (isCondition(expression)) return ConditionKind.CONDITION;
	if (expression.kind === ConditionNotKind.NOT) return ConditionKind.NOT;
	return expression.kind;
}

/** 创建指定类型的空条件表达式。 */
export function createEmptyConditionExpression(kind: ConditionKindType): ConditionExpression {
	if (kind === ConditionKind.CONDITION) return {};
	if (kind === ConditionKind.NOT) {
		return { kind: ConditionNotKind.NOT, item: {} };
	}
	return { kind, items: [] };
}

/** 条件是否包含实际内容，用于切换类型时提示。 */
export function hasConditionContent(expression: ConditionExpression): boolean {
	if (isCondition(expression)) {
		return Object.keys(expression).length > 0;
	}

	if (expression.kind === ConditionNotKind.NOT) {
		return hasConditionContent(expression.item);
	}

	return expression.items.length > 0;
}
