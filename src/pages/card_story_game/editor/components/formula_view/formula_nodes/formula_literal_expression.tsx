import { memo, useCallback } from "react";
import { InputNumber } from "antd";

import type { Formula } from "../../../../card_story_game_types/index.ts";
import { FormulaOp } from "../../../../card_story_game_types/index.ts";
import FormulaTypeSelect from "../formula_type_select/formula_type_select.tsx";
import formulaStyle from "./formula_node.module.scss";
import style from "./formula_literal_expression.module.scss";
import treeStyle from "../../../styles/formula_and_condition_positioning.module.scss";

type LiteralFormula = Extract<Formula, { op: typeof FormulaOp.LITERAL }>;

interface FormulaLiteralExpressionProps {
	value: LiteralFormula;
	onChange?: (value: Formula) => void;
	onTypeChange: (op: FormulaOp) => void;
	onDelete?: () => void;
	hasCondition?: boolean;
	onConditionClick?: () => void;
}

const FormulaLiteralExpression = memo(function FormulaLiteralExpression({
	value,
	onChange,
	onTypeChange,
	onDelete,
	hasCondition,
	onConditionClick,
}: FormulaLiteralExpressionProps) {
	const width = `${Math.max(2, String(value.value).length)}ch`;

	const handleChange = useCallback(
		(next: number | null) => {
			if (typeof next !== "number") return;
			onChange?.({ ...value, value: next });
		},
		[onChange, value],
	);

	return (
		<span className={`${treeStyle.expressionNode} ${formulaStyle.formulaNode}`}>
			<FormulaTypeSelect
				value={FormulaOp.LITERAL}
				onChange={onTypeChange}
				onDelete={onDelete}
				hasCondition={hasCondition}
				onConditionClick={onConditionClick}
			/>
			<span className={`${treeStyle.expressionDelimiter} ${formulaStyle.formulaNodeParen} ${formulaStyle.formulaNodeOpenParen}`}>(</span>
			<InputNumber
				size="small"
				controls={false}
				className={style.formulaLiteralInput}
				style={{ width: `calc(${width} + 0.2rem)` }}
				value={value.value}
				onChange={handleChange}
			/>
			<span className={`${treeStyle.expressionDelimiter} ${formulaStyle.formulaNodeParen}`}>)</span>
		</span>
	);
});

export default FormulaLiteralExpression;
