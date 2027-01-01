import { memo } from "react";
import { Form, Input, Select } from "antd";
import type { FormInstance } from "antd";

import { TagKind } from "../../../../card_story_game_types/index.ts";
import type { TagItem } from "../../../../card_story_game_types/index.ts";
import CustomInput from "../../../../../../components/custom_input/custom_input.tsx";
import CustomTextArea from "../../../../../../components/custom_text_area/custom_text_area.tsx";
import type { EditorTagInfo } from "../../../hooks/use_editor_tag_info.ts";
import { TagKindOptions } from "../tag_kind_meta.ts";

interface TagFormProps {
	form: FormInstance<TagItem>;
	tagInfo: EditorTagInfo;
}

/** 标签抽屉里的 Form 字段。 */
const TagForm = memo(function TagForm({ form, tagInfo }: TagFormProps) {
	return (
		<Form<TagItem>
			form={form}
			initialValues={{ id: tagInfo.nextId, kind: TagKind.STATE }}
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
								Object.hasOwn(tagInfo.tagKeyRecord, value) &&
								tagInfo.tagKeyRecord[value] !== form.getFieldValue("id")
							) {
								return Promise.reject(new Error("key 已存在"));
							}
							return Promise.resolve();
						},
					},
				]}
			>
				<CustomInput placeholder="例如 食物" />
			</Form.Item>

			<Form.Item name="kind" label="kind" rules={[{ required: true, message: "请选择标签类型" }]}>
				<Select options={TagKindOptions} />
			</Form.Item>

			<Form.Item name="desc" label="desc">
				<CustomTextArea rows={3} placeholder="给编辑者看的说明" />
			</Form.Item>
		</Form>
	);
});

export default TagForm;
