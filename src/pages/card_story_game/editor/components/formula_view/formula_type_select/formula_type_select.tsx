import { memo, useCallback, useState } from "react";
import type { MouseEvent } from "react";
import { DeleteOutlined, FlagOutlined } from "@ant-design/icons";
import { Popover } from "antd";

import { FormulaOpLabel, FormulaOpOptions } from ".././formula_op_meta.ts";
import type { FormulaOp } from "../../../../card_story_game_types/index.ts";
import style from "./formula_type_select.module.scss";
import treeStyle from "../../../styles/formula_and_condition/positioning.module.scss";
import actionsStyle from "../../../styles/formula_and_condition/node_actions.module.scss";

interface FormulaTypeSelectProps {
	value: FormulaOp;
	onChange: (value: FormulaOp) => void;
	onDelete?: () => void;
	hasCondition?: boolean;
	onConditionClick?: () => void;
}

/** 点击公式类型 token 后，在气泡里切换公式类型。 */
const FormulaTypeSelect = memo(function FormulaTypeSelect({
	value,
	onChange,
	onDelete,
	hasCondition = false,
	onConditionClick,
}: FormulaTypeSelectProps) {
	const [open, setOpen] = useState(false);

	const handleOptionClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			onChange(event.currentTarget.value as FormulaOp);
			setOpen(false);
		},
		[onChange],
	);

	const handleDelete = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			event.stopPropagation();
			onDelete?.();
		},
		[onDelete],
	);

	const handleConditionClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			event.stopPropagation();
			onConditionClick?.();
		},
		[onConditionClick],
	);

	return (
		<Popover
			trigger="click"
			open={open}
			onOpenChange={setOpen}
			content={
				<div className={style.formulaTypeMenu}>
					{FormulaOpOptions.map((option) => (
						<button
							key={option.value}
							type="button"
							className={option.value === value ? style.formulaTypeOptionActive : style.formulaTypeOption}
							value={option.value}
							onClick={handleOptionClick}
						>
							<span>{option.label}</span>
							<span className={style.formulaTypeValue}>{option.value}</span>
						</button>
					))}
				</div>
			}
			placement="bottomLeft"
		>
			<span
				className={`${treeStyle.expressionTypeControl} ${style.formulaTypeControl} ${actionsStyle.expressionNodeActionGroup}`}
			>
				<span className={`${treeStyle.expressionTypeMarker} ${style.formulaTypeTrigger}`} title={FormulaOpLabel[value]}>
					{value}
				</span>
				{(onConditionClick || onDelete) && (
					<span className={actionsStyle.expressionNodeActions}>
						{onConditionClick && (
							<button
								type="button"
								className={`${actionsStyle.expressionActionButton} ${hasCondition ? actionsStyle.expressionActionActive : ""}`}
								onClick={handleConditionClick}
								title={hasCondition ? "编辑条件" : "添加条件"}
								aria-label={hasCondition ? "编辑条件" : "添加条件"}
							>
								<FlagOutlined />
							</button>
						)}
						{onDelete && (
							<button
								type="button"
								className={`${actionsStyle.expressionActionButton} ${actionsStyle.expressionActionDanger}`}
								onClick={handleDelete}
								title="删除此参数"
								aria-label="删除此参数"
							>
								<DeleteOutlined />
							</button>
						)}
					</span>
				)}
			</span>
		</Popover>
	);
});

export default FormulaTypeSelect;
