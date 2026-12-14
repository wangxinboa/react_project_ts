import { Fragment, memo, useCallback } from "react";

import type { Condition, ConditionExpression, ConditionGroup } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionNode from "./condition_expression_node.tsx";
import { ConditionKindLabel } from "../condition_expression_meta.ts";
import style from "../condition_expression_view.module.scss";

interface ConditionGroupPreviewProps {
	value: ConditionGroup;
	sceneProfile: GameSceneProfile;
	isRoot?: boolean;
	onChange?: (value: ConditionExpression) => void;
	onRequestEditLeaf: (condition: Condition, onSave: (condition: Condition) => void) => void;
	onRequestAddChild: (onSave: (condition: Condition) => void) => void;
}

/** 且 / 或条件内容；根节点不额外包一层括号。 */
const ConditionGroupPreview = memo(function ConditionGroupPreview({
	value,
	sceneProfile,
	isRoot = false,
	onChange,
	onRequestEditLeaf,
	onRequestAddChild,
}: ConditionGroupPreviewProps) {
	const label = ConditionKindLabel[value.kind];

	const handleAddChild = useCallback(() => {
		onRequestAddChild((child) => {
			onChange?.({ ...value, items: [...value.items, child] });
		});
	}, [onChange, onRequestAddChild, value]);

	return (
		<span className={style.logicPreview}>
			{isRoot ? null : <span className={style.logicKeyword}>{label}</span>}
			<span className={style.logicOpenParen}>(</span>

			<span className={style.logicItems}>
				{value.items.map((child, index) => (
					<Fragment key={index}>
						{index > 0 ? <span className={style.logicSeparator}>,</span> : null}
						<ConditionExpressionNode
							value={child}
							sceneProfile={sceneProfile}
							onChange={(nextChild) => {
								const items = [...value.items];
								items[index] = nextChild;
								onChange?.({ ...value, items });
							}}
							onRequestEditLeaf={onRequestEditLeaf}
							onRequestAddChild={onRequestAddChild}
						/>
					</Fragment>
				))}

				{value.items.length > 0 ? <span className={style.logicSeparator}>,</span> : null}
				<span className={style.logicAdd} onClick={handleAddChild} title="添加子条件">
					...
				</span>
			</span>

			<span className={style.logicCloseParen}>)</span>
		</span>
	);
});

export default ConditionGroupPreview;
