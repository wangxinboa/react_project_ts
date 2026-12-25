import { memo, useCallback } from "react";
import { App } from "antd";

import { isCondition } from "../../../../card_story_game_types/index.ts";
import type { Condition, ConditionExpression } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionNodeContent from "./condition_expression_node_content.tsx";
import ConditionExpressionTypeSelect from "./condition_expression_type_select/condition_expression_type_select.tsx";
import { createEmptyConditionExpression, getConditionKind, hasConditionContent } from "../condition_expression_utils/condition_expression_kind.ts";
import type { ConditionKind } from "../condition_expression_utils/condition_expression_meta.ts";
import treeStyle from "../../../styles/formula_and_condition/positioning.module.scss";
import spacingStyle from "../../../styles/formula_and_condition/spacing.module.scss";
import actionsStyle from "../../../styles/formula_and_condition/node_actions.module.scss";

interface ConditionExpressionNodeProps {
	value: ConditionExpression;
	sceneProfile: GameSceneProfile;
	onChange?: (value: ConditionExpression) => void;
	onRequestEditLeaf: (condition: Condition, onSave: (condition: Condition) => void) => void;
	onRequestAddChild: (onSave: (condition: Condition) => void) => void;
	onDelete?: () => void;
}

/** 条件表达式节点；每个节点都可以切换普通 / AND / OR / NOT。 */
const ConditionExpressionNode = memo(function ConditionExpressionNode({
	value,
	sceneProfile,
	onChange,
	onRequestEditLeaf,
	onRequestAddChild,
	onDelete,
}: ConditionExpressionNodeProps) {
	const { modal } = App.useApp();

	const applyKind = useCallback(
		(kind: ConditionKind) => {
			onChange?.(createEmptyConditionExpression(kind));
		},
		[onChange],
	);

	const handleKindChange = useCallback(
		(kind: ConditionKind) => {
			if (getConditionKind(value) === kind) return;

			if (!hasConditionContent(value)) {
				applyKind(kind);
				return;
			}

			modal.confirm({
				title: "切换条件类型",
				content: "切换后会清空当前条件内容，是否继续？",
				okText: "切换",
				cancelText: "取消",
				onOk: () => applyKind(kind),
			});
		},
		[applyKind, modal, value],
	);

	const handleEdit = useCallback(() => {
		if (!isCondition(value)) return;
		onRequestEditLeaf(value, (nextCondition) => onChange?.(nextCondition));
	}, [onChange, onRequestEditLeaf, value]);

	return (
		<>
			<ConditionExpressionTypeSelect
				value={getConditionKind(value)}
				onChange={handleKindChange}
				onEdit={isCondition(value) ? handleEdit : undefined}
				onDelete={onDelete}
			/>
			<ConditionExpressionNodeContent
				value={value}
				sceneProfile={sceneProfile}
				onChange={onChange}
				onRequestEditLeaf={onRequestEditLeaf}
				onRequestAddChild={onRequestAddChild}
			/>
		</>
	);
});

/** 给条件子节点补一层 expressionNode，保证子节点仍有独立的 hover 层级。 */
const ConditionExpressionNodeWrapper = memo(function ConditionExpressionNodeWrapper(
	props: ConditionExpressionNodeProps,
) {
	return (
		<span
			className={`${treeStyle.expressionNode} ${spacingStyle.expressionInlineFlow} ${actionsStyle.expressionNodeActionsScope}`}
		>
			<ConditionExpressionNode {...props} />
		</span>
	);
});

export { ConditionExpressionNodeWrapper };
export default ConditionExpressionNode;
