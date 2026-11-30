import { memo, useCallback } from "react";

import type { AttributeDefinition, CardTemplate, Formula, TagItem } from "../../../card_story_game_types/index.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";
import FormulaAddExpression from "./formula_add_expression.tsx";
import FormulaLiteralExpression from "./formula_literal_expression.tsx";
import FormulaTypeSelect from "./formula_type_select.tsx";
import { FormulaOpLabel, createFormula } from "./formula_op_meta.ts";
import style from "./formula_expression.module.scss";

interface FormulaExpressionProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	value?: Formula;
	onChange?: (value: Formula) => void;
	onDelete?: () => void;
}

/** 公式表达式入口；第一版只实现 literal。 */
const FormulaExpression = memo(function FormulaExpression({
	attributes,
	tags,
	cardTemplates,
	value,
	onChange,
	onDelete,
}: FormulaExpressionProps) {
	const handleTypeChange = useCallback(
		(op: FormulaOp) => {
			const next = createFormula(op);
			if (value?.condition) next.condition = value.condition;
			onChange?.(next);
		},
		[onChange, value],
	);

	if (!value) {
		return <div className={style.formulaExpression}>暂无公式</div>;
	}

	switch (value.op) {
		case FormulaOp.LITERAL:
			return <FormulaLiteralExpression value={value} onChange={onChange} onTypeChange={handleTypeChange} onDelete={onDelete} />;
		case FormulaOp.ADD:
			return (
				<FormulaAddExpression
					attributes={attributes}
					tags={tags}
					cardTemplates={cardTemplates}
					value={value as Formula & { op: typeof FormulaOp.ADD; args: Formula[] }}
					onChange={onChange}
					onTypeChange={handleTypeChange}
					onDelete={onDelete}
				/>
			);
		default:
			return (
				<div className={style.formulaExpression}>
					<FormulaTypeSelect value={value.op} onChange={handleTypeChange} onDelete={onDelete} />
					<span className={style.formulaToken}>(</span>
					<span className={style.formulaToken}>暂不支持 {FormulaOpLabel[value.op]}</span>
					<span className={style.formulaToken}>)</span>
				</div>
			);
	}
});

export default FormulaExpression;
