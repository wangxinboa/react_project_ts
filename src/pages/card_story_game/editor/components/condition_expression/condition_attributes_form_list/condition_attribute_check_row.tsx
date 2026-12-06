import { memo, useCallback, useState } from "react";
import type { ReactNode } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Form, Select } from "antd";

import { AttributeType } from "../../../../card_story_game_types/index.ts";
import type { Condition } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeComparisonsFormList from "./condition_attribute_comparisons_form_list.tsx";
import ConditionAttributePlaceholder from "./condition_attribute_placeholder/condition_attribute_placeholder.tsx";
import style from "./condition_attribute_check_row.module.scss";

interface ConditionAttributeCheckRowProps {
	index: number;
	sceneProfile: GameSceneProfile;
	onRemove: () => void;
}

const ConditionAttributeCheckRow = memo(function ConditionAttributeCheckRow({
	index,
	sceneProfile,
	onRemove,
}: ConditionAttributeCheckRowProps) {
	const form = Form.useFormInstance<Condition>();
	const selectedAttributeId = Form.useWatch(["attributes", index, "attributeId"], form);
	const selectedAttribute = selectedAttributeId ? sceneProfile.attributeById[selectedAttributeId] : undefined;
	const attributeType = selectedAttribute?.type;
	const [comparisonErrors, setComparisonErrors] = useState<ReactNode[]>([]);

	const handleAttributeChange = useCallback(
		(attributeId?: number) => {
			if (!attributeId) return;

			const attribute = sceneProfile.attributeById[attributeId];
			if (!attribute) return;

			form.setFieldValue(["attributes", index, "type"], attribute.type);
		},
		[form, index, sceneProfile.attributeById],
	);

	return (
		<div className={`${style.attributeRow} compact-form-item`}>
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

				{comparisonErrors.length > 0 ? (
					<div className={style.attributeRowErrors}>
						{comparisonErrors.map((error, errorIndex) => (
							<div key={errorIndex}>{error}</div>
						))}
					</div>
				) : null}
			</div>

			<div className={style.attributeComparisons}>
				{attributeType === AttributeType.CARD_REF || attributeType === AttributeType.CARD_REF_LIST ? (
					<ConditionAttributePlaceholder attributeType={attributeType} />
				) : (
					<ConditionAttributeComparisonsFormList
						index={index}
						sceneProfile={sceneProfile}
						onErrorsChange={setComparisonErrors}
					/>
				)}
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

export default ConditionAttributeCheckRow;
