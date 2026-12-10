import { memo } from "react";
import { Checkbox, Form } from "antd";

import { CARD_REF_VALUE_EXISTS_LABEL } from "./condition_attribute_card_ref_form_meta.ts";
import style from "./condition_attribute_card_ref_form.module.scss";

interface ConditionAttributeCardRefFormProps {
	index: number;
}

/** 卡牌引用属性的存在性判断。 */
const ConditionAttributeCardRefForm = memo(function ConditionAttributeCardRefForm({
	index,
}: ConditionAttributeCardRefFormProps) {
	return (
		<Form.Item
			className={style.cardRefField}
			name={[index, "refValueExists"]}
			valuePropName="checked"
			initialValue={true}
		>
			<Checkbox>{CARD_REF_VALUE_EXISTS_LABEL}</Checkbox>
		</Form.Item>
	);
});

export default ConditionAttributeCardRefForm;
