import { memo } from "react";

import style from "./condition_expression_preview.module.scss";

/** 条件表达式回显占位，后续在这里展示条件摘要。 */
const ConditionExpressionPreview = memo(function ConditionExpressionPreview() {
	return <span className={style.preview} />;
});

export default ConditionExpressionPreview;
