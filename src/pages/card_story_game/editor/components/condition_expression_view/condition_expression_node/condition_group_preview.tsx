import { Fragment, memo, useCallback } from "react";

import type { Condition, ConditionExpression, ConditionGroup } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { ConditionExpressionNodeWrapper } from "./condition_expression_node.tsx";
import style from "./condition_expression_node.module.scss";
import treeStyle from "../../../styles/formula_and_condition/positioning.module.scss";
import spacingStyle from "../../../styles/formula_and_condition/spacing.module.scss";

interface ConditionGroupPreviewProps {
	value: ConditionGroup;
	sceneProfile: GameSceneProfile;
	onChange?: (value: ConditionExpression) => void;
	onRequestEditLeaf: (condition: Condition, onSave: (condition: Condition) => void) => void;
	onRequestAddChild: (onSave: (condition: Condition) => void) => void;
}

/** 且 / 或条件内容；根节点不额外包一层括号。 */
const ConditionGroupPreview = memo(function ConditionGroupPreview({
	value,
	sceneProfile,
	onChange,
	onRequestEditLeaf,
	onRequestAddChild,
}: ConditionGroupPreviewProps) {
	const handleAddChild = useCallback(() => {
		onRequestAddChild((child) => {
			onChange?.({ ...value, items: [...value.items, child] });
		});
	}, [onChange, onRequestAddChild, value]);

	const handleChildChange = useCallback(
		(index: number, nextChild: ConditionExpression) => {
			const items = [...value.items];
			items[index] = nextChild;
			onChange?.({ ...value, items });
		},
		[onChange, value],
	);

	const handleChildDelete = useCallback(
		(index: number) => {
			const items = [...value.items];
			items.splice(index, 1);
			onChange?.({ ...value, items });
		},
		[onChange, value],
	);

	return (
		<span
			className={`${treeStyle.expressionContent} ${style.conditionPreviewLogic} ${spacingStyle.expressionInlineFlow}`}
		>
			<span className={`${treeStyle.expressionDelimiter} ${style.conditionPreviewLogicOpenParen}`}>(</span>

			<span className={`${style.conditionPreviewLogicItems} ${spacingStyle.expressionInlineFlow}`}>
				{value.items.map((child, index) => (
					<Fragment key={index}>
						{index > 0 ? <span className={style.conditionPreviewLogicSeparator}>,</span> : null}
						<ConditionExpressionNodeWrapper
							value={child}
							sceneProfile={sceneProfile}
							onChange={(nextChild) => handleChildChange(index, nextChild)}
							onRequestEditLeaf={onRequestEditLeaf}
							onRequestAddChild={onRequestAddChild}
							onDelete={onChange ? () => handleChildDelete(index) : undefined}
						/>
					</Fragment>
				))}

				{value.items.length > 0 ? <span className={style.conditionPreviewLogicSeparator}>,</span> : null}
				<span className={style.conditionPreviewLogicAdd} onClick={handleAddChild} title="添加子条件">
					...
				</span>
			</span>

			<span className={`${treeStyle.expressionDelimiter} ${style.conditionPreviewLogicCloseParen}`}>)</span>
		</span>
	);
});

export default ConditionGroupPreview;
