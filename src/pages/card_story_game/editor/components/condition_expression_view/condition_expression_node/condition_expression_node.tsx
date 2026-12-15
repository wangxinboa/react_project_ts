import { memo } from "react";

import { ConditionNotKind, isCondition } from "../../../../card_story_game_types/index.ts";
import type { Condition, ConditionExpression } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionGroupPreview from "./condition_group_preview.tsx";
import ConditionLeafPreview from "./condition_leaf_preview/condition_leaf_preview.tsx";
import ConditionNotPreview from "./condition_not_preview.tsx";

interface ConditionExpressionNodeProps {
	value: ConditionExpression;
	sceneProfile: GameSceneProfile;
	isRoot?: boolean;
	onChange?: (value: ConditionExpression) => void;
	onRequestEditLeaf: (condition: Condition, onSave: (condition: Condition) => void) => void;
	onRequestAddChild: (onSave: (condition: Condition) => void) => void;
}

/** 条件表达式节点分发。 */
const ConditionExpressionNode = memo(function ConditionExpressionNode({
	value,
	sceneProfile,
	isRoot = false,
	onChange,
	onRequestEditLeaf,
	onRequestAddChild,
}: ConditionExpressionNodeProps) {
	if (isCondition(value)) {
		return (
			<ConditionLeafPreview
				condition={value}
				sceneProfile={sceneProfile}
				onChange={onChange}
				onRequestEditLeaf={onRequestEditLeaf}
			/>
		);
	}

	if (value.kind === ConditionNotKind.NOT) {
		return (
			<ConditionNotPreview
				value={value}
				sceneProfile={sceneProfile}
				isRoot={isRoot}
				onChange={onChange}
				onRequestEditLeaf={onRequestEditLeaf}
				onRequestAddChild={onRequestAddChild}
			/>
		);
	}

	return (
		<ConditionGroupPreview
			value={value}
			sceneProfile={sceneProfile}
			isRoot={isRoot}
			onChange={onChange}
			onRequestEditLeaf={onRequestEditLeaf}
			onRequestAddChild={onRequestAddChild}
		/>
	);
});

export default ConditionExpressionNode;
