import { memo, useCallback, useState } from "react";
import type { MouseEvent } from "react";
import { Popover } from "antd";

import { ConditionKindLabel, ConditionKindOptions } from "../../condition_expression_meta.ts";
import type { ConditionKind } from "../../condition_expression_meta.ts";
import style from "./condition_expression_type_select.module.scss";
import treeStyle from "../../../../styles/formula_and_condition/positioning.module.scss";

interface ConditionExpressionTypeSelectProps {
	value: ConditionKind;
	onChange: (value: ConditionKind) => void;
}

/** 点击条件类型标记切换普通 / AND / OR / NOT。 */
const ConditionExpressionTypeSelect = memo(function ConditionExpressionTypeSelect({
	value,
	onChange,
}: ConditionExpressionTypeSelectProps) {
	const [open, setOpen] = useState(false);

	const handleOptionClick = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			onChange(event.currentTarget.value as ConditionKind);
			setOpen(false);
		},
		[onChange],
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
			<span className={`${treeStyle.expressionTypeControl} ${style.conditionTypeControl}`} title="切换条件类型">
				<span className={`${treeStyle.expressionTypeMarker} ${style.conditionTypeTrigger}`}>{ConditionKindLabel[value]}</span>
			</span>
		</Popover>
	);
});

export default ConditionExpressionTypeSelect;
