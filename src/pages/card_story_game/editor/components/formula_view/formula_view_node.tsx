import { memo } from "react";

import type { Formula } from "../../../card_story_game_types/index.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";
import FormulaAddExpression from "./formula_nodes/formula_add_expression.tsx";
import FormulaLiteralExpression from "./formula_nodes/formula_literal_expression.tsx";
import FormulaTypeSelect from "./formula_type_select/formula_type_select.tsx";
import { FormulaOpLabel } from "./formula_op_meta.ts";
import type { GameSceneProfile } from "../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import style from "./formula_view.module.scss";
import treeStyle from "../../styles/formula_and_condition_positioning.module.scss";

interface FormulaViewNodeProps {
	sceneProfile: GameSceneProfile;
	value: Formula;
	onChange?: (value: Formula) => void;
	onDelete?: () => void;
	hasCondition: boolean;
	onConditionClick?: () => void;
	onTypeChange: (op: FormulaOp) => void;
}

/** 根据公式 op 渲染对应节点。 */
const FormulaViewNode = memo(function FormulaViewNode({
	sceneProfile,
	value,
	onChange,
	onDelete,
	hasCondition,
	onConditionClick,
	onTypeChange,
}: FormulaViewNodeProps) {
	switch (value.op) {
		case FormulaOp.LITERAL:
			return (
				<FormulaLiteralExpression
					value={value}
					onChange={onChange}
					onTypeChange={onTypeChange}
					onDelete={onDelete}
					hasCondition={hasCondition}
					onConditionClick={onConditionClick}
				/>
			);
		case FormulaOp.ADD:
			return (
				<FormulaAddExpression
					sceneProfile={sceneProfile}
					value={value as Formula & { op: typeof FormulaOp.ADD; args: Formula[] }}
					onChange={onChange}
					onTypeChange={onTypeChange}
					onDelete={onDelete}
					hasCondition={hasCondition}
					onConditionClick={onConditionClick}
				/>
			);
		default:
			return (
				<span className={`${treeStyle.expressionNode} ${style.formulaUnsupported}`}>
					<FormulaTypeSelect
						value={value.op}
						onChange={onTypeChange}
						onDelete={onDelete}
						hasCondition={hasCondition}
						onConditionClick={onConditionClick}
					/>
					<span className={`${treeStyle.expressionDelimiter} ${style.formulaUnsupportedText}`}>(</span>
					<span className={style.formulaUnsupportedText}>暂不支持 {FormulaOpLabel[value.op]}</span>
					<span className={`${treeStyle.expressionDelimiter} ${style.formulaUnsupportedText}`}>)</span>
				</span>
			);
	}
});

export default FormulaViewNode;
