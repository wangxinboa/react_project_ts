import { memo, useCallback, useRef } from "react";
import { DeleteOutlined } from "@ant-design/icons";

import type { Condition, ConditionExpression } from "../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionNode from "./condition_expression_node/condition_expression_node.tsx";
import ConditionExpressionDrawer from "../condition_expression_form/condition_expression_drawer.tsx";
import type { ConditionExpressionDrawerHandle } from "../condition_expression_form/condition_expression_drawer.tsx";
import style from "./condition_expression_view.module.scss";

export interface ConditionExpressionViewClassNames {
	root?: string;
	keyword?: string;
	paren?: string;
}

interface ConditionExpressionViewProps {
	value?: ConditionExpression;
	onDelete?: () => void;
	onChange?: (value: ConditionExpression) => void;
	classNames?: ConditionExpressionViewClassNames;
	sceneProfile: GameSceneProfile;
	targetDescription?: string;
}

/** 条件表达式内联编辑器；负责条件外框和叶子 Drawer。 */
const ConditionExpressionView = memo(function ConditionExpressionView({
	value,
	onDelete,
	onChange,
	classNames,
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
			<span className={`${style.conditionExpression} ${classNames?.root ?? ""}`}>
				<span className={style.conditionKeywordControl} data-condition-control>
					<span className={`${style.conditionKeyword} ${classNames?.keyword ?? ""}`}>condition</span>
					{onDelete ? (
						<span className={style.conditionActions}>
							<button
								type="button"
								className={style.conditionDelete}
								onClick={onDelete}
								title="删除条件"
								aria-label="删除条件"
							>
								<DeleteOutlined />
							</button>
						</span>
					) : null}
					<span className={`${style.conditionOpenParen} ${classNames?.paren ?? ""}`}>(</span>
				</span>
				<ConditionExpressionNode
					value={value}
					sceneProfile={sceneProfile}
					onChange={onChange}
					onRequestEditLeaf={handleRequestEditLeaf}
					onRequestAddChild={handleRequestAddChild}
				/>
				<span className={`${style.conditionCloseParen} ${classNames?.paren ?? ""}`}>)</span>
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
