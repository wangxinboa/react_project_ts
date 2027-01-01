import { memo, useCallback } from "react";
import { Form, Input, Select } from "antd";
import type { FormInstance } from "antd";

import { AttributeType, FormulaOp } from "../../../../card_story_game_types/index.ts";
import type { AttributeDefinition } from "../../../../card_story_game_types/index.ts";
import CustomInput from "../../../../../../components/custom_input/custom_input.tsx";
import CustomTextArea from "../../../../../../components/custom_text_area/custom_text_area.tsx";
import FormulaView from "../../../components/formula_view/formula_view.tsx";
import { createFormula } from "../../../components/formula_view/formula_op_meta.ts";
import type { EditorAttributeInfo } from "../../../hooks/use_editor_attribute_info.ts";
import { GameScene } from "../../../hooks/use_game_scene_profiles/game_scene.ts";
import type { GameSceneProfileMap } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { AttributeTypeOptions } from "../attribute_type_meta.ts";

interface AttributeFormProps {
	form: FormInstance<AttributeDefinition>;
	attributeInfo: EditorAttributeInfo;
	sceneProfiles: GameSceneProfileMap;
}

/** 属性抽屉里的 Form 字段。 */
const AttributeForm = memo(function AttributeForm({ form, attributeInfo, sceneProfiles }: AttributeFormProps) {
	const attributeType = Form.useWatch("type", form);

	const handleTypeChange = useCallback(
		(type: AttributeType) => {
			if (type !== AttributeType.DERIVED_NUMBER) return;
			if (!form.getFieldValue("formula")) {
				form.setFieldValue("formula", createFormula(FormulaOp.ADD));
			}
		},
		[form],
	);

	return (
		<Form<AttributeDefinition>
			form={form}
			initialValues={{ id: attributeInfo.nextId }}
			layout="horizontal"
			labelAlign="left"
			labelCol={{ flex: "72px" }}
			wrapperCol={{ flex: 1 }}
			colon={false}
		>
			<Form.Item name="id" label="ID">
				<Input disabled />
			</Form.Item>

			<Form.Item
				name="key"
				label="key"
				rules={[
					{ required: true, message: "请输入 key" },
					{
						validator: (_, value: string) => {
							if (
								value &&
								Object.hasOwn(attributeInfo.attributeKeyRecord, value) &&
								attributeInfo.attributeKeyRecord[value] !== form.getFieldValue("id")
							) {
								return Promise.reject(new Error("key 已存在"));
							}
							return Promise.resolve();
						},
					},
				]}
			>
				<CustomInput placeholder="例如 satiety" />
			</Form.Item>

			<Form.Item name="type" label="type" rules={[{ required: true }]}>
				<Select options={AttributeTypeOptions} onChange={handleTypeChange} />
			</Form.Item>

			{attributeType === AttributeType.DERIVED_NUMBER && (
				<Form.Item name="formula" label="formula" rules={[{ required: true, message: "派生属性必须提供 formula" }]}>
					<FormulaView sceneProfile={sceneProfiles[GameScene.DERIVED_ATTRIBUTE]} />
				</Form.Item>
			)}

			<Form.Item name="label" label="label" rules={[{ required: true, message: "请输入 label" }]}>
				<CustomInput placeholder="例如 饱食" />
			</Form.Item>

			<Form.Item name="desc" label="desc">
				<CustomTextArea rows={3} placeholder="给编辑者看的说明" />
			</Form.Item>
		</Form>
	);
});

export default AttributeForm;
