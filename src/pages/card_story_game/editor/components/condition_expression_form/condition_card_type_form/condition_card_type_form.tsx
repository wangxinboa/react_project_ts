import { memo } from "react";
import { Form, Select } from "antd";

import {
	CardTypeConditionKey,
	CardTypeOptions,
} from "../../condition_expression_view/condition_expression_utils/condition_expression_meta.ts";
import style from "./condition_card_type_form.module.scss";

/** 条件的卡牌类型字段；两个字段同时填写时都生效。 */
const ConditionCardTypeForm = memo(function ConditionCardTypeForm() {
	return (
		<div className={style.cardType}>
			<div className={style.cardTypeRow}>
				<span className={style.cardTypeLabel}>必须等于</span>
				<Form.Item name={CardTypeConditionKey.IS_CARD_TYPE} noStyle>
					<Select
						className={style.cardTypeSelect}
						allowClear
						placeholder="选择卡牌类型"
						options={CardTypeOptions}
					/>
				</Form.Item>
			</div>

			<div className={style.cardTypeRow}>
				<span className={style.cardTypeLabel}>属于任一</span>
				<Form.Item name={CardTypeConditionKey.IS_ANY_CARD_TYPE} noStyle>
					<Select
						className={style.cardTypeSelect}
						mode="multiple"
						allowClear
						placeholder="选择多个卡牌类型"
						options={CardTypeOptions}
					/>
				</Form.Item>
			</div>
		</div>
	);
});

export default ConditionCardTypeForm;
