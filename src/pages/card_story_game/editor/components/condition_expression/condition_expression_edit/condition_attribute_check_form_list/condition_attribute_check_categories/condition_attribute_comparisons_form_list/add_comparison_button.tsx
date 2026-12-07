import { memo, useCallback } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";

import { FormulaOp, NumberComparator } from "../../../../../../../card_story_game_types/index.ts";
import type { BaseNumberCheck } from "../../../../../../../card_story_game_types/index.ts";
import { createFormula } from "../../../../../formula_expression/formula_op_meta.ts";
import style from "./condition_attribute_comparisons_form_list.module.scss";

interface AddComparisonButtonProps {
	onAdd: (value: BaseNumberCheck) => void;
}

const AddComparisonButton = memo(function AddComparisonButton({ onAdd }: AddComparisonButtonProps) {
	const handleClick = useCallback(() => {
		onAdd({
			comparator: NumberComparator.GT,
			value: createFormula(FormulaOp.LITERAL),
		});
	}, [onAdd]);

	return (
		<Button className={style.addComparisonButton} type="text" icon={<PlusOutlined />} onClick={handleClick}>
			添加比较
		</Button>
	);
});

export default AddComparisonButton;
