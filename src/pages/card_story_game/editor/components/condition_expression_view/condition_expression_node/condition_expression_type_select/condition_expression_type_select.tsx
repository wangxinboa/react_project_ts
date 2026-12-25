import { memo, useCallback, useState } from "react";
import type { MouseEvent } from "react";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Popover } from "antd";

import { ConditionKindLabel, ConditionKindOptions } from "../../condition_expression_utils/condition_expression_meta.ts";
import type { ConditionKind } from "../../condition_expression_utils/condition_expression_meta.ts";
import style from "./condition_expression_type_select.module.scss";
import treeStyle from "../../../../styles/formula_and_condition/positioning.module.scss";
import actionsStyle from "../../../../styles/formula_and_condition/node_actions.module.scss";

interface ConditionExpressionTypeSelectProps {
	value: ConditionKind;
	onChange: (value: ConditionKind) => void;
	onEdit?: () => void;
	onDelete?: () => void;
}

/** 条件节点类型；切换标记，并提供节点级编辑/删除操作入口。 */
const ConditionExpressionTypeSelect = memo(function ConditionExpressionTypeSelect({
	value,
	onChange,
	onEdit,
	onDelete,
}: ConditionExpressionTypeSelectProps) {
	const [open, setOpen] = useState(false);

	const handleOptionClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			onChange(event.currentTarget.value as ConditionKind);
			setOpen(false);
		},
		[onChange],
	);

	const handleEditClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			event.stopPropagation();
			onEdit?.();
		},
		[onEdit],
	);

	const handleDeleteClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			event.stopPropagation();
			onDelete?.();
		},
		[onDelete],
	);

	return (
		<Popover
			trigger="click"
			open={open}
			onOpenChange={setOpen}
			content={
				<div className={style.conditionTypeMenu}>
					{ConditionKindOptions.map((option) => (
						<button
							key={option.value}
							type="button"
							className={option.value === value ? style.conditionTypeOptionActive : style.conditionTypeOption}
							value={option.value}
							onClick={handleOptionClick}
						>
							<span>{option.label}</span>
							<span className={style.conditionTypeHint}>{option.value}</span>
						</button>
					))}
				</div>
			}
			placement="bottomLeft"
		>
			<span
				className={`${treeStyle.expressionTypeControl} ${style.conditionTypeControl} ${actionsStyle.expressionNodeActionGroup}`}
				title="切换条件类型"
			>
				<span className={`${treeStyle.expressionTypeMarker} ${style.conditionTypeTrigger}`}>
					{ConditionKindLabel[value]}
				</span>
				{onEdit || onDelete ? (
					<span className={actionsStyle.expressionNodeActions}>
						{onEdit ? (
							<button
								type="button"
								className={actionsStyle.expressionActionButton}
								onClick={handleEditClick}
								title="编辑条件"
								aria-label="编辑条件"
							>
								<EditOutlined />
							</button>
						) : null}
						{onDelete ? (
							<button
								type="button"
								className={`${actionsStyle.expressionActionButton} ${actionsStyle.expressionActionDanger}`}
								onClick={handleDeleteClick}
								title="删除条件"
								aria-label="删除条件"
							>
								<DeleteOutlined />
							</button>
						) : null}
					</span>
				) : null}
			</span>
		</Popover>
	);
});

export default ConditionExpressionTypeSelect;
