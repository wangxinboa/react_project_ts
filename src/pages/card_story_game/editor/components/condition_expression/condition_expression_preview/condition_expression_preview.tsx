import { memo, useCallback } from "react";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

import { isCondition } from "../../../../card_story_game_types/index.ts";
import type { Condition, ConditionExpression } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionPreview from "./condition_preview.tsx";
import style from "./condition_expression_preview.module.scss";

export interface ConditionExpressionPreviewClassNames {
	root?: string;
	keyword?: string;
	paren?: string;
}

interface ConditionExpressionPreviewProps {
	value?: ConditionExpression;
	onEdit?: () => void;
	onDelete?: () => void;
	onChange?: (value: ConditionExpression) => void;
	classNames?: ConditionExpressionPreviewClassNames;
	sceneProfile: GameSceneProfile;
}

/** 条件表达式回显入口，负责 condition ( ) 外框。 */
const ConditionExpressionPreview = memo(function ConditionExpressionPreview({
	value,
	onEdit,
	onDelete,
	onChange,
	classNames,
	sceneProfile,
}: ConditionExpressionPreviewProps) {
	const handleConditionChange = useCallback(
		(condition: Condition) => {
			if (!value || !isCondition(value)) return;
			onChange?.(condition);
		},
		[onChange, value],
	);

	if (!value || !isCondition(value)) {
		return null;
	}

	return (
		<span className={`${style.conditionBlock} ${classNames?.root ?? ""}`}>
			<span className={style.conditionKeywordControl} data-condition-control>
				<span className={`${style.conditionKeyword} ${classNames?.keyword ?? ""}`}>condition</span>
				{onEdit || onDelete ? (
					<span className={style.conditionActions}>
						{onEdit ? (
							<button
								type="button"
								className={style.conditionEdit}
								onClick={onEdit}
								title="编辑条件"
								aria-label="编辑条件"
							>
								<EditOutlined />
							</button>
						) : null}
						{onDelete ? (
							<button
								type="button"
								className={style.conditionDelete}
								onClick={onDelete}
								title="删除条件"
								aria-label="删除条件"
							>
								<DeleteOutlined />
							</button>
						) : null}
					</span>
				) : null}
			</span>

			<span className={`${style.conditionOpenParen} ${classNames?.paren ?? ""}`}>(</span>
			<ConditionPreview condition={value} sceneProfile={sceneProfile} onChange={handleConditionChange} />
			<span className={`${style.conditionCloseParen} ${classNames?.paren ?? ""}`}>)</span>
		</span>
	);
});

export default ConditionExpressionPreview;
