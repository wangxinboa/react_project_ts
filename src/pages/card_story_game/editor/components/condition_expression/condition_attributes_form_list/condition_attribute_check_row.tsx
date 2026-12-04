import { memo, useCallback, useState } from "react";
import type { ReactNode } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Form, Select } from "antd";

import { AttributeCheckType, AttributeType } from "../../../../card_story_game_types/index.ts";
import type { AttributeDefinition, CardTemplate, Condition, TagItem } from "../../../../card_story_game_types/index.ts";

import type { EditorAttributeInfo } from "../../../use_editor_attribute_info.ts";
import ConditionAttributeComparisonsFormList from "./condition_attribute_comparisons_form_list.tsx";
import style from "./condition_attribute_check_row.module.scss";

interface ConditionAttributeCheckRowProps {
	index: number;
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	onRemove: () => void;
}

const ConditionAttributeCheckRow = memo(function ConditionAttributeCheckRow({
	index,
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
	onRemove,
}: ConditionAttributeCheckRowProps) {
	const form = Form.useFormInstance<Condition>();
	const [comparisonErrors, setComparisonErrors] = useState<ReactNode[]>([]);

	const handleAttributeChange = useCallback(
		(attributeId?: number) => {
			if (!attributeId) return;
			const attribute = attributeInfo.attributeById.get(attributeId);
			if (!attribute) return;

			const type =
				attribute.type === AttributeType.DERIVED_NUMBER
					? AttributeCheckType.DERIVED_NUMBER
					: AttributeCheckType.BASE_NUMBER;

			form.setFieldValue(["attributes", index, "type"], type);
		},
		[attributeInfo, form, index],
	);

	return (
		<div className={`${style.attributeRow} compact-form-item`}>
			<div className={style.attributeField}>
				<Form.Item name={[index, "attributeId"]} rules={[{ required: true, message: "请选择属性" }]}>
					<Select
						className={style.attributeSelect}
						placeholder="选择属性"
						options={attributeInfo.numericOptions}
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
				<ConditionAttributeComparisonsFormList
					index={index}
					attributes={attributes}
					tags={tags}
					cardTemplates={cardTemplates}
					attributeInfo={attributeInfo}
					onErrorsChange={setComparisonErrors}
				/>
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
