import { memo, useCallback } from "react";

import type { Condition, ConditionExpression, ConditionNot } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionNode from "./condition_expression_node.tsx";
import style from "../condition_expression_view.module.scss";

interface ConditionNotPreviewProps {
	value: ConditionNot;
	sceneProfile: GameSceneProfile;
	isRoot?: boolean;
	onChange?: (value: ConditionExpression) => void;
	onRequestEditLeaf: (condition: Condition, onSave: (condition: Condition) => void) => void;
	onRequestAddChild: (onSave: (condition: Condition) => void) => void;
}

/** 非条件内容，使用 ! 表达逻辑取反。 */
const ConditionNotPreview = memo(function ConditionNotPreview({
	value,
	sceneProfile,
	isRoot = false,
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
		<span className={style.logicPreview}>
			{isRoot ? null : <span className={style.logicKeyword}>NOT</span>}
			<span className={style.logicOpenParen}>(</span>
			<ConditionExpressionNode
				value={value.item}
				sceneProfile={sceneProfile}
				onChange={handleChildChange}
				onRequestEditLeaf={onRequestEditLeaf}
				onRequestAddChild={onRequestAddChild}
			/>
			<span className={style.logicCloseParen}>)</span>
		</span>
	);
});

export default ConditionNotPreview;
