import { memo } from "react";
import { Form } from "antd";

import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { AttributeExistenceKey, AttributeExistenceLabel } from "../../condition_expression_view/condition_expression_utils/condition_expression_meta.ts";
import AttributeSelect from "../../attribute_select/attribute_select.tsx";
import style from "./condition_attribute_existence_form.module.scss";

interface ConditionAttributeExistenceFormProps {
	sceneProfile: GameSceneProfile;
}

/** 条件的属性存在性字段；三个字段同时填写时都生效。 */
const ConditionAttributeExistenceForm = memo(function ConditionAttributeExistenceForm({
	sceneProfile,
}: ConditionAttributeExistenceFormProps) {
	return (
		<div className={style.attributeExistence}>
			<div className={style.attributeExistenceRow}>
				<span className={style.attributeExistenceLabel}>{AttributeExistenceLabel[AttributeExistenceKey.HAS_ATTRIBUTE]}</span>
				<Form.Item name={["attributeExistence", AttributeExistenceKey.HAS_ATTRIBUTE]} noStyle>
					<AttributeSelect
						className={style.attributeExistenceSelect}
						allowClear
						placeholder="选择一个属性"
						options={sceneProfile.attributes}
						attributeRecordById={sceneProfile.attributeRecordById}
					/>
				</Form.Item>
			</div>

			<div className={style.attributeExistenceRow}>
				<span className={style.attributeExistenceLabel}>{AttributeExistenceLabel[AttributeExistenceKey.HAS_ATTRIBUTES]}</span>
				<Form.Item name={["attributeExistence", AttributeExistenceKey.HAS_ATTRIBUTES]} noStyle>
					<AttributeSelect
						className={style.attributeExistenceSelect}
						mode="multiple"
						allowClear
						placeholder="选择多个属性"
						options={sceneProfile.attributes}
						attributeRecordById={sceneProfile.attributeRecordById}
					/>
				</Form.Item>
			</div>

			<div className={style.attributeExistenceRow}>
				<span className={style.attributeExistenceLabel}>{AttributeExistenceLabel[AttributeExistenceKey.HAS_ANY_ATTRIBUTE]}</span>
				<Form.Item name={["attributeExistence", AttributeExistenceKey.HAS_ANY_ATTRIBUTE]} noStyle>
					<AttributeSelect
						className={style.attributeExistenceSelect}
						mode="multiple"
						allowClear
						placeholder="选择候选属性"
						options={sceneProfile.attributes}
						attributeRecordById={sceneProfile.attributeRecordById}
					/>
				</Form.Item>
			</div>
		</div>
	);
});

export default ConditionAttributeExistenceForm;
