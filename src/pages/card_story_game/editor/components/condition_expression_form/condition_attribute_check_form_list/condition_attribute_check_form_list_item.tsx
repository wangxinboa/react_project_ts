import { memo, useCallback } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Form, Input } from "antd";

import { AttributeType } from "../../../../card_story_game_types/index.ts";
import type { Condition } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import AttributeSelect from "../../attribute_select/attribute_select.tsx";
import ConditionAttributeCheckCategory from "./condition_attribute_check_categories/condition_attribute_check_category.tsx";
import style from "./condition_attribute_check_form_list_item.module.scss";

interface ConditionAttributeCheckFormListItemListItemProps {
	index: number;
	sceneProfile: GameSceneProfile;
	onRemove: () => void;
}

const ConditionAttributeCheckFormListItem = memo(function ConditionAttributeCheckFormListItem({
	index,
	sceneProfile,
	onRemove,
}: ConditionAttributeCheckFormListItemListItemProps) {
	const form = Form.useFormInstance<Condition>();
	const selectedAttributeId = Form.useWatch(["attributes", index, "attributeId"], form);
	const selectedAttribute = selectedAttributeId ? sceneProfile.attributeRecordById[selectedAttributeId] : undefined;
	const attributeType = selectedAttribute?.type;

	const handleAttributeChange = useCallback(
		(attributeId?: number) => {
			if (!attributeId) return;

			const attribute = sceneProfile.attributeRecordById[attributeId];
			if (!attribute) return;

			form.setFieldValue(["attributes", index, "type"], attribute.type);

			if (attribute.type !== AttributeType.CARD_REF_LIST) return;

			if (form.getFieldValue(["attributes", index, "refListsMatch"]) === undefined) {
				form.setFieldValue(["attributes", index, "refListsMatch"], {});
			}
		},
		[form, index, sceneProfile.attributeRecordById],
	);

	return (
		<div className={`${style.attributeRow} compact-form-item`}>
			<Form.Item name={[index, "type"]} hidden>
				<Input />
			</Form.Item>

			<div className={style.attributeField}>
				<Form.Item name={[index, "attributeId"]} rules={[{ required: true, message: "请选择属性" }]}>
					<AttributeSelect
						className={style.attributeSelect}
						placeholder="选择属性"
						options={sceneProfile.attributes}
						attributeRecordById={sceneProfile.attributeRecordById}
						onChange={handleAttributeChange}
						allowClear
					/>
				</Form.Item>
			</div>

			<div className={style.attributeComparisons}>
				<ConditionAttributeCheckCategory index={index} attributeType={attributeType} sceneProfile={sceneProfile} />
			</div>
			<Button
				type="text"
				danger
				icon={<DeleteOutlined />}
				onClick={onRemove}
				title="删除属性条件"
				aria-label="删除属性条件"
			/>
		</div>
	);
});

export default ConditionAttributeCheckFormListItem;
