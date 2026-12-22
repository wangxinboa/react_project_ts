import { memo, useCallback } from "react";

import type { Condition, ConditionExpression, ConditionNot } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { ConditionExpressionNodeWrapper } from "./condition_expression_node.tsx";
import style from "./condition_expression_node.module.scss";
import treeStyle from "../../../styles/formula_and_condition_positioning.module.scss";
import spacingStyle from "../../../styles/formula_and_condition_spacing.module.scss";

interface ConditionNotPreviewProps {
	value: ConditionNot;
	sceneProfile: GameSceneProfile;
	onChange?: (value: ConditionExpression) => void;
	onRequestEditLeaf: (condition: Condition, onSave: (condition: Condition) => void) => void;
	onRequestAddChild: (onSave: (condition: Condition) => void) => void;
}

/** 非条件内容，使用 ! 表达逻辑取反。 */
const ConditionNotPreview = memo(function ConditionNotPreview({
	value,
	sceneProfile,
	onChange,
	onRequestEditLeaf,
	onRequestAddChild,
}: ConditionNotPreviewProps) {
	const handleChildChange = useCallback(
		(child: ConditionExpression) => {
			onChange?.({ ...value, item: child });
		},
		[onChange, value],
	);

	return (
		<span
			className={`${treeStyle.expressionContent} ${style.conditionPreviewLogic} ${spacingStyle.expressionInlineFlow}`}
		>
			<span className={`${treeStyle.expressionDelimiter} ${style.conditionPreviewLogicOpenParen}`}>(</span>
			<ConditionExpressionNodeWrapper
				value={value.item}
				sceneProfile={sceneProfile}
				onChange={handleChildChange}
				onRequestEditLeaf={onRequestEditLeaf}
				onRequestAddChild={onRequestAddChild}
			/>
			<span className={`${treeStyle.expressionDelimiter} ${style.conditionPreviewLogicCloseParen}`}>)</span>
		</span>
	);
});

export default ConditionNotPreview;
