import React, { memo, useCallback } from "react";

import type { AttributeDefinition, CardTemplate, Formula, TagItem } from "../../../../card_story_game_types/index.ts";
import type { EditorAttributeInfo } from "../../../hooks/use_editor_attribute_info.ts";
import { FormulaOp } from "../../../../card_story_game_types/index.ts";
import FormulaExpression from "../formula_expression.tsx";
import FormulaTypeSelect from "../formula_type_select.tsx";
import formulaStyle from "../formula_expression.module.scss";
import style from "./formula_add_expression.module.scss";

type AddFormula = Formula & { op: typeof FormulaOp.ADD; args: Formula[] };

interface FormulaAddExpressionProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	value: AddFormula;
	onChange?: (value: Formula) => void;
	onTypeChange: (op: FormulaOp) => void;
	onDelete?: () => void;
	hasCondition?: boolean;
	onConditionClick?: () => void;
}

const FormulaAddExpression = memo(function FormulaAddExpression({
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
	value,
	onChange,
	onTypeChange,
	onDelete,
	hasCondition,
	onConditionClick,
}: FormulaAddExpressionProps) {
	const args = value.args;

	const addArgument = useCallback(() => {
		onChange?.({
			...value,
			args: [...args, { op: FormulaOp.LITERAL, value: 0 }],
		});
	}, [args, onChange, value]);

	const updateArgument = useCallback(
		(index: number, next: Formula) => {
			const nextArgs = [...args];
			nextArgs[index] = next;
			onChange?.({ ...value, args: nextArgs });
		},
		[args, onChange, value],
	);

	const deleteArgument = useCallback(
		(index: number) => {
			const nextArgs: Formula[] = [];

			for (let i = 0; i < args.length; i++) {
				if (i !== index) nextArgs.push(args[i]);
			}

			onChange?.({ ...value, args: nextArgs });
		},
		[args, onChange, value],
	);

	return (
		<span className={formulaStyle.formulaExpression}>
			<FormulaTypeSelect
				value={FormulaOp.ADD}
				onChange={onTypeChange}
				onDelete={onDelete}
				hasCondition={hasCondition}
				onConditionClick={onConditionClick}
			/>
			<span className={`${formulaStyle.formulaExpressionParen} ${formulaStyle.formulaExpressionOpenParen}`}>(</span>
			{args.map((arg, index) => (
				<React.Fragment key={index}>
					<FormulaExpression
						attributes={attributes}
						tags={tags}
						cardTemplates={cardTemplates}
						attributeInfo={attributeInfo}
						value={arg}
						onChange={(next) => updateArgument(index, next)}
						onDelete={args.length > 2 ? () => deleteArgument(index) : undefined}
					/>
					{index < args.length - 1 ? <span className={style.formulaAddExpressionComma}>,</span> : null}
				</React.Fragment>
			))}
			{args.length > 0 ? <span className={style.formulaAddExpressionComma}>,</span> : null}
			<span className={style.formulaAddMore} onClick={addArgument} title="添加参数" aria-label="添加参数">
				...
			</span>
			<span className={formulaStyle.formulaExpressionParen}>)</span>
		</span>
	);
});

export default FormulaAddExpression;
