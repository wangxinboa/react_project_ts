import { memo, useCallback } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Form, Input, Select } from "antd";

import { AttributeType } from "../../../../../card_story_game_types/index.ts";
import type { Condition } from "../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckCategory from "./condition_attribute_check_categories/condition_attribute_check_category.tsx";
import style from "./condition_attribute_check.module.scss";

interface ConditionAttributeCheckProps {
	index: number;
	sceneProfile: GameSceneProfile;
	onRemove: () => void;
}

const ConditionAttributeCheck = memo(function ConditionAttributeCheck({
	index,
	sceneProfile,
	onRemove,
}: ConditionAttributeCheckProps) {
	const form = Form.useFormInstance<Condition>();
	const selectedAttributeId = Form.useWatch(["attributes", index, "attributeId"], form);
	const selectedAttribute = selectedAttributeId ? sceneProfile.attributeById[selectedAttributeId] : undefined;
	const attributeType = selectedAttribute?.type;

	const handleAttributeChange = useCallback(
		(attributeId?: number) => {
			if (!attributeId) return;

			const attribute = sceneProfile.attributeById[attributeId];
			if (!attribute) return;

			form.setFieldValue(["attributes", index, "type"], attribute.type);

			if (attribute.type !== AttributeType.CARD_REF_LIST) return;

			if (form.getFieldValue(["attributes", index, "refListsMatch"]) === undefined) {
				form.setFieldValue(["attributes", index, "refListsMatch"], {});
			}
		},
		[form, index, sceneProfile.attributeById],
	);

	return (
		<div className={`${style.attributeRow} compact-form-item`}>
			<Form.Item name={[index, "type"]} hidden>
				<Input />
			</Form.Item>

			<div className={style.attributeField}>
				<Form.Item name={[index, "attributeId"]} rules={[{ required: true, message: "请选择属性" }]}>
					<Select
						className={style.attributeSelect}
						placeholder="选择属性"
						options={sceneProfile.attributeOptions}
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

export default ConditionAttributeCheck;
