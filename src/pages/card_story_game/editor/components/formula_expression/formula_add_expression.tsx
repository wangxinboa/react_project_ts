import { memo, useCallback } from "react";

import type { AttributeDefinition, CardTemplate, Formula, TagItem } from "../../../card_story_game_types/index.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";
import FormulaExpression from "./formula_expression.tsx";
import FormulaTypeSelect from "./formula_type_select.tsx";
import style from "./formula_add_expression.module.scss";

type AddFormula = Formula & { op: typeof FormulaOp.ADD; args: Formula[] };

interface FormulaAddExpressionProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	value: AddFormula;
	onChange?: (value: Formula) => void;
	onTypeChange: (op: FormulaOp) => void;
	onDelete?: () => void;
}

const FormulaAddExpression = memo(function FormulaAddExpression({
	attributes,
	tags,
	cardTemplates,
	value,
	onChange,
	onTypeChange,
	onDelete,
}: FormulaAddExpressionProps) {
	const args = value.args;

	const addArgument = useCallback(() => {
		onChange?.({
			...value,
			args: [...args, { op: FormulaOp.LITERAL, value: 0 }],
		});
	}, [args, onChange, value]);

	const deleteArgument = useCallback((index: number) => {
		onChange?.({
			...value,
			args: args.filter((_, itemIndex) => itemIndex !== index),
		});
	}, [args, onChange, value]);

	return (
		<div className={style.formulaAddExpression}>
			<FormulaTypeSelect className={style.formulaOperationToken} value={FormulaOp.ADD} onChange={onTypeChange} onDelete={onDelete} />
			<span className={style.formulaParen}>(</span>
			{args.map((arg, index) => (
				<span className={style.formulaArgument} key={index}>
					<FormulaExpression
						attributes={attributes}
						tags={tags}
						cardTemplates={cardTemplates}
						value={arg}
						onChange={(next) => {
							const nextArgs = [...args];
							nextArgs[index] = next;
							onChange?.({ ...value, args: nextArgs });
						}}
						onDelete={args.length > 2 ? () => deleteArgument(index) : undefined}
					/>
					{index < args.length - 1 ? <span className={style.formulaToken}>,</span> : null}
				</span>
			))}
			{args.length > 0 ? <span className={style.formulaToken}>,</span> : null}
			<button
				type="button"
				className={style.formulaAddMore}
				onClick={addArgument}
				title="添加参数"
				aria-label="添加参数"
			>
				...
			</button>
			<span className={style.formulaParen}>)</span>
		</div>
	);
});

export default FormulaAddExpression;
