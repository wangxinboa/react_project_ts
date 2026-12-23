import { memo, useCallback, useRef } from "react";
import { DeleteOutlined } from "@ant-design/icons";

import type { Condition, ConditionExpression } from "../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionNode from "./condition_expression_node/condition_expression_node.tsx";
import ConditionExpressionDrawer from "../condition_expression_form/condition_expression_drawer.tsx";
import type { ConditionExpressionDrawerHandle } from "../condition_expression_form/condition_expression_drawer.tsx";
import style from "./condition_expression_view.module.scss";
import treeStyle from "../../styles/formula_and_condition/positioning.module.scss";
import spacingStyle from "../../styles/formula_and_condition/spacing.module.scss";
import actionsStyle from "../../styles/formula_and_condition/node_actions.module.scss";

interface ConditionExpressionViewProps {
	value?: ConditionExpression;
	onDelete?: () => void;
	onChange?: (value: ConditionExpression) => void;
	sceneProfile: GameSceneProfile;
	targetDescription?: string;
}

/** 条件表达式内联编辑器；负责条件外框和叶子 Drawer。 */
const ConditionExpressionView = memo(function ConditionExpressionView({
	value,
	onDelete,
	onChange,
	sceneProfile,
	targetDescription,
}: ConditionExpressionViewProps) {
	const drawerRef = useRef<ConditionExpressionDrawerHandle>(null);
	const pendingSaveRef = useRef<((condition: Condition) => void) | null>(null);

	const handleLeafSave = useCallback((condition: Condition) => {
		const commit = pendingSaveRef.current;
		if (!commit) return false;
		commit(condition);
		pendingSaveRef.current = null;
		return true;
	}, []);

	const handleRequestEditLeaf = useCallback((condition: Condition, onSave: (condition: Condition) => void) => {
		pendingSaveRef.current = onSave;
		drawerRef.current?.edit(condition);
	}, []);

	const handleRequestAddChild = useCallback((onSave: (condition: Condition) => void) => {
		pendingSaveRef.current = onSave;
		drawerRef.current?.create();
	}, []);

	if (!value) {
		return null;
	}

	return (
		<>
			<span
				className={`${treeStyle.expressionNode} ${treeStyle.expressionCondition} ${style.conditionExpression} ${spacingStyle.expressionInlineFlow} ${actionsStyle.expressionNodeActionsScope}`}
			>
				<span
					className={`${treeStyle.expressionKeywordControl} ${style.conditionKeywordControl} ${actionsStyle.expressionNodeActionGroup}`}
				>
					<span className={`${treeStyle.expressionTypeMarker} ${style.conditionKeyword}`}>condition</span>
					{onDelete ? (
						<span className={actionsStyle.expressionNodeActions}>
							<button
								type="button"
								className={`${actionsStyle.expressionActionButton} ${actionsStyle.expressionActionDanger}`}
								onClick={onDelete}
								title="删除条件"
								aria-label="删除条件"
							>
								<DeleteOutlined />
							</button>
						</span>
					) : null}
				</span>
				<span className={`${treeStyle.expressionDelimiter} ${style.conditionOpenParen}`}>(</span>
				<ConditionExpressionNode
					value={value}
					sceneProfile={sceneProfile}
					onChange={onChange}
					onRequestEditLeaf={handleRequestEditLeaf}
					onRequestAddChild={handleRequestAddChild}
				/>
				<span className={`${treeStyle.expressionDelimiter} ${style.conditionCloseParen}`}>)</span>
			</span>

			<ConditionExpressionDrawer
				ref={drawerRef}
				sceneProfile={sceneProfile}
				targetDescription={targetDescription}
				onSave={handleLeafSave}
			/>
		</>
	);
});

export default ConditionExpressionView;
