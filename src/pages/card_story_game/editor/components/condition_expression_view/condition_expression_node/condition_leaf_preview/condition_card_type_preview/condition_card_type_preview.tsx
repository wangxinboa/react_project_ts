import { Fragment, memo, useMemo } from "react";

import type { CardType, Condition } from "../../../../../../card_story_game_types/index.ts";
import { CardTypeConditionKey, CardTypeConditionLabel, CardTypeLabel } from "../../../condition_expression_utils/condition_expression_meta.ts";
import spacingStyle from "../../../../../styles/formula_and_condition/spacing.module.scss";
import style from "./condition_card_type_preview.module.scss";

interface ConditionCardTypePreviewProps {
	value: Pick<Condition, "isCardType" | "isAnyCardType">;
}

interface CardTypeConditionClause {
	key: CardTypeConditionKey;
	value: string;
}

function getCardTypeLabels(cardTypes: CardType[]): string {
	const labels: string[] = [];
	for (let i = 0; i < cardTypes.length; i++) {
		labels.push(CardTypeLabel[cardTypes[i]]);
	}
	return labels.join("、");
}

/** 条件目标卡的卡牌类型判断回显。 */
const ConditionCardTypePreview = memo(function ConditionCardTypePreview({ value }: ConditionCardTypePreviewProps) {
	const clauses = useMemo<CardTypeConditionClause[]>(() => {
		const nextClauses: CardTypeConditionClause[] = [];

		// isCardType：卡牌类型必须等于指定类型
		if (value.isCardType !== undefined) {
			nextClauses.push({
				key: CardTypeConditionKey.IS_CARD_TYPE,
				value: CardTypeLabel[value.isCardType],
			});
		}

		// isAnyCardType：卡牌类型必须属于该集合
		if (value.isAnyCardType?.length) {
			nextClauses.push({
				key: CardTypeConditionKey.IS_ANY_CARD_TYPE,
				value: getCardTypeLabels(value.isAnyCardType),
			});
		}

		return nextClauses;
	}, [value]);

	if (clauses.length === 0) return null;

	return (
		<span className={`${style.conditionCardTypePreview} ${spacingStyle.expressionInlineFlow}`}>
			{clauses.map((clause, index) => (
				<Fragment key={clause.key}>
					{index > 0 ? <span className={style.conditionCardTypePreviewSeparator}>;</span> : null}
					<span className={style.conditionCardTypePreviewItem}>
						{CardTypeConditionLabel[clause.key]}: {clause.value}
					</span>
				</Fragment>
			))}
		</span>
	);
});

export default ConditionCardTypePreview;
