import { memo, useCallback } from "react";

import type { ConditionExpression, Formula } from "../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";
import ConditionExpressionView from "../condition_expression_view/condition_expression_view.tsx";
import FormulaViewNode from "./formula_view_node.tsx";
import { createFormula } from "./formula_op_meta.ts";
import style from "./formula_view.module.scss";
import treeStyle from "../../styles/formula_and_condition/positioning.module.scss";
import spacingStyle from "../../styles/formula_and_condition/spacing.module.scss";
import actionsStyle from "../../styles/formula_and_condition/node_actions.module.scss";

interface FormulaViewProps {
	sceneProfile: GameSceneProfile;
	value?: Formula;
	onChange?: (value: Formula) => void;
	onDelete?: () => void;
}

/** 公式表达式入口。 */
const FormulaView = memo(function FormulaView({ sceneProfile, value, onChange, onDelete }: FormulaViewProps) {
	const handleTypeChange = useCallback(
		(op: FormulaOp) => {
			const next = createFormula(op);
			if (value?.condition) next.condition = value.condition;
			onChange?.(next);
		},
		[onChange, value],
	);

	const hasCondition = Boolean(value?.condition);

	const handleAddCondition = useCallback(() => {
		if (!value) return;
		onChange?.({ ...value, condition: {} });
	}, [onChange, value]);

	const handleDeleteCondition = useCallback(() => {
		if (!value) return;
		const next = { ...value };
		delete next.condition;
		onChange?.(next);
	}, [onChange, value]);

	const handleConditionChange = useCallback(
		(condition: ConditionExpression) => {
			if (!value) return;
			onChange?.({ ...value, condition });
		},
		[onChange, value],
	);

	if (!value) {
		return <span className={style.formulaEmpty}>暂无公式</span>;
	}

	return (
		<>
			{value?.condition ? (
				<span
					className={`${treeStyle.expressionFormulaPair} ${style.formulaViewWithCondition} ${spacingStyle.expressionInlineFlow} ${actionsStyle.expressionNodeActionsPair}`}
				>
					<span
						className={`${treeStyle.expressionNode} ${treeStyle.expressionFormulaView} ${style.formulaView} ${spacingStyle.expressionInlineFlow} ${actionsStyle.expressionNodeActionsScope}`}
					>
						<span className={`${treeStyle.expressionDelimiter} ${style.formulaViewOpenBracket}`}>[</span>
						<FormulaViewNode
							sceneProfile={sceneProfile}
							value={value}
							onChange={onChange}
							onDelete={onDelete}
							hasCondition={hasCondition}
							onConditionClick={hasCondition ? undefined : handleAddCondition}
							onTypeChange={handleTypeChange}
						/>
						<span className={`${treeStyle.expressionDelimiter} ${style.formulaViewCloseBracket}`}>]</span>
					</span>
					<ConditionExpressionView
						value={value.condition}
						onDelete={handleDeleteCondition}
						sceneProfile={sceneProfile}
						onChange={handleConditionChange}
					/>
				</span>
			) : (
				<span
					className={`${treeStyle.expressionNode} ${treeStyle.expressionFormulaView} ${style.formulaView} ${spacingStyle.expressionInlineFlow} ${actionsStyle.expressionNodeActionsScope}`}
				>
					<FormulaViewNode
						sceneProfile={sceneProfile}
						value={value}
						onChange={onChange}
						onDelete={onDelete}
						hasCondition={hasCondition}
						onConditionClick={hasCondition ? undefined : handleAddCondition}
						onTypeChange={handleTypeChange}
					/>
				</span>
			)}
		</>
	);
});

export default FormulaView;
