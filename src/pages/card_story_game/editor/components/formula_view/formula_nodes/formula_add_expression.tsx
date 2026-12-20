import React, { memo, useCallback } from "react";

import type { Formula } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { FormulaOp } from "../../../../card_story_game_types/index.ts";
import FormulaView from "../formula_view.tsx";
import FormulaTypeSelect from "../formula_type_select/formula_type_select.tsx";
import formulaStyle from "./formula_node.module.scss";
import style from "./formula_add_expression.module.scss";
import treeStyle from "../../../styles/formula_and_condition_positioning.module.scss";

type AddFormula = Formula & { op: typeof FormulaOp.ADD; args: Formula[] };

interface FormulaAddExpressionProps {
	sceneProfile: GameSceneProfile;
	value: AddFormula;
	onChange?: (value: Formula) => void;
	onTypeChange: (op: FormulaOp) => void;
	onDelete?: () => void;
	hasCondition?: boolean;
	onConditionClick?: () => void;
}

const FormulaAddExpression = memo(function FormulaAddExpression({
	sceneProfile,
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
		<span className={`${treeStyle.expressionNode} ${formulaStyle.formulaNode}`}>
			<FormulaTypeSelect
				value={FormulaOp.ADD}
				onChange={onTypeChange}
				onDelete={onDelete}
				hasCondition={hasCondition}
				onConditionClick={onConditionClick}
			/>
			<span className={`${treeStyle.expressionDelimiter} ${formulaStyle.formulaNodeParen} ${formulaStyle.formulaNodeOpenParen}`}>(</span>
			{args.map((arg, index) => (
				<React.Fragment key={index}>
					<FormulaView
						sceneProfile={sceneProfile}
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
			<span className={`${treeStyle.expressionDelimiter} ${formulaStyle.formulaNodeParen}`}>)</span>
		</span>
	);
});

export default FormulaAddExpression;
