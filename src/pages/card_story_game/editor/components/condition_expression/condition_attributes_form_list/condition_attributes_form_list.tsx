import { memo, useCallback } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Form } from "antd";

import type {
	AttributeCheck,
	AttributeDefinition,
	CardTemplate,
	TagItem,
} from "../../../../card_story_game_types/index.ts";
import type { EditorAttributeInfo } from "../../../use_editor_attribute_info.ts";
import ConditionAttributeCheckRow from "./condition_attribute_check_row.tsx";
import style from "./condition_attributes_form_list.module.scss";

interface ConditionAttributesFormListProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
}

/** 条件的属性检查列表：草稿选择、Form.List 和增删逻辑。 */

interface AddAttributeButtonProps {
	disabled: boolean;
	onAdd: (value: AttributeCheck) => void;
}

const AddAttributeButton = memo(function AddAttributeButton({ disabled, onAdd }: AddAttributeButtonProps) {
	const handleClick = useCallback(() => {
		onAdd({} as AttributeCheck);
	}, [onAdd]);

	return (
		<Button
			className={style.addAttributeButton}
			type="text"
			icon={<PlusOutlined />}
			disabled={disabled}
			onClick={handleClick}
		>
			添加属性条件
		</Button>
	);
});

const ConditionAttributesFormList = memo(function ConditionAttributesFormList({
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
}: ConditionAttributesFormListProps) {
	return (
		<div className={style.attributeSection}>
			<Form.List name="attributes">
				{(fields, { add, remove }) => (
					<>
						<div className={style.attributeLabels}>
							<span>属性</span>
							<span>比较条件</span>
							<span />
						</div>

						{fields.map((field) => (
							<ConditionAttributeCheckRow
								key={field.key}
								index={field.name}
								attributes={attributes}
								tags={tags}
								cardTemplates={cardTemplates}
								attributeInfo={attributeInfo}
								onRemove={() => remove(field.name)}
							/>
						))}

						<AddAttributeButton
							disabled={attributeInfo.numericOptions.length === 0}
							onAdd={add}
						/>
					</>
				)}
			</Form.List>
		</div>
	);
});

export default ConditionAttributesFormList;
