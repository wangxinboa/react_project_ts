import { memo, useCallback, useState } from "react";
import type { MouseEvent } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { Popover } from "antd";

import { FormulaOpLabel, FormulaOpOptions } from "./formula_op_meta.ts";
import type { FormulaOp } from "../../../card_story_game_types/index.ts";
import style from "./formula_type_select.module.scss";

interface FormulaTypeSelectProps {
	value: FormulaOp;
	onChange: (value: FormulaOp) => void;
	className?: string;
	onDelete?: () => void;
}

/** 点击公式类型 token 后，在气泡里切换公式类型。 */
const FormulaTypeSelect = memo(function FormulaTypeSelect({ value, onChange, className, onDelete }: FormulaTypeSelectProps) {
	const [open, setOpen] = useState(false);

	const handleOptionClick = useCallback((event: MouseEvent<HTMLButtonElement>) => {
		onChange(event.currentTarget.value as FormulaOp);
		setOpen(false);
	}, [onChange]);

	const handleDelete = useCallback((event: MouseEvent<HTMLButtonElement>) => {
		event.stopPropagation();
		onDelete?.();
	}, [onDelete]);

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
			<span className={style.formulaTypeControl}>
				<span
					className={className ? `${style.formulaTypeTrigger} ${className}` : style.formulaTypeTrigger}
					title={FormulaOpLabel[value]}
				>
					{value}
				</span>
				{onDelete ? (
					<button
						type="button"
						className={style.formulaTypeDelete}
						onClick={handleDelete}
						title="删除此参数"
						aria-label="删除此参数"
					>
						<DeleteOutlined />
					</button>
				) : null}
			</span>
		</Popover>
	);
});

export default FormulaTypeSelect;
