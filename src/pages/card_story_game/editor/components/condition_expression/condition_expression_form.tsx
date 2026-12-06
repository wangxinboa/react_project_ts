import { memo } from "react";
import { Form } from "antd";
import type { FormInstance } from "antd";

import type { AttributeDefinition, CardTemplate, Condition, TagItem } from "../../../card_story_game_types/index.ts";
import type { EditorAttributeInfo } from "../../hooks/use_editor_attribute_info.ts";
import CustomTextArea from "../../../../../components/custom_text_area/custom_text_area.tsx";
import ConditionAttributesFormList from "./condition_attributes_form_list/condition_attributes_form_list.tsx";
import style from "./condition_expression_form.module.scss";

interface ConditionExpressionFormProps {
	form: FormInstance<Condition>;
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	needTarget: boolean;
}

/** 条件表单根组件；第一轮只支持叶子条件和数值属性。 */
const ConditionExpressionForm = memo(function ConditionExpressionForm({
	form,
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
	needTarget,
}: ConditionExpressionFormProps) {
	return (
		<Form<Condition>
			form={form}
			layout="horizontal"
			labelAlign="left"
			labelCol={{ flex: "72px" }}
			wrapperCol={{ flex: 1 }}
			colon={false}
			className={style.conditionForm}
		>
			<Form.Item name="desc" label="描述">
				<CustomTextArea rows={3} placeholder="给编辑者看的条件说明" />
			</Form.Item>

			{needTarget ? (
				<Form.Item label="目标">
					<span className={style.targetPlaceholder}>当前卡（目标编辑后续开放）</span>
				</Form.Item>
			) : null}

			<Form.Item label="属性条件">
				<ConditionAttributesFormList
					attributes={attributes}
					tags={tags}
					cardTemplates={cardTemplates}
					attributeInfo={attributeInfo}
				/>
			</Form.Item>
		</Form>
	);
});

export default ConditionExpressionForm;
