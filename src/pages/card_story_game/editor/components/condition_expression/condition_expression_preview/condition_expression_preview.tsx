import { memo } from "react";

import type { ConditionExpression } from "../../../../card_story_game_types/index.ts";
import ConditionPreview from "./condition_preview.tsx";
import style from "./condition_expression_preview.module.scss";

interface ConditionExpressionPreviewProps {
	value?: ConditionExpression;
}

/** 条件表达式回显入口；目前只展示叶子 Condition。 */
const ConditionExpressionPreview = memo(function ConditionExpressionPreview({
	value,
}: ConditionExpressionPreviewProps) {
	if (!value || "kind" in value) {
		return null;
	}

	return (
		<span className={style.preview}>
			<ConditionPreview condition={value} />
		</span>
	);
});

export default ConditionExpressionPreview;
