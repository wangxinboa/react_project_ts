import { memo } from "react";
import { Select } from "antd";
import type { SelectProps } from "antd";

import type { AttributeDefinition } from "../../../card_story_game_types/index.ts";
import { AttributeTypeLabel } from "../../sections/attribute_page/attribute_type_meta.ts";
import style from "./attribute_select.module.scss";

const ATTRIBUTE_FIELD_NAMES = {
	label: "label",
	value: "id",
} as const;

interface AttributeSelectProps extends Omit<SelectProps<number, AttributeDefinition>, "options" | "optionRender"> {
	options: AttributeDefinition[];
	attributeRecordById: Record<number, AttributeDefinition>;
}

/** 属性专用下拉；直接接收 AttributeDefinition[]。 */
const AttributeSelect = memo(function AttributeSelect({
	options,
	attributeRecordById,
	...props
}: AttributeSelectProps) {
	return (
		<Select<number, AttributeDefinition>
			{...props}
			options={options}
			fieldNames={ATTRIBUTE_FIELD_NAMES}
			optionRender={(option) => (
				<span className={style.attributeOption}>
					<span className={style.attributeOptionLabel}>{option.data.label}</span>
					<span className={style.attributeOptionType}>{AttributeTypeLabel[option.data.type]}</span>
				</span>
			)}
			labelRender={(labelProps) => {
				const attribute = attributeRecordById[Number(labelProps.value)];

				if (!attribute) return labelProps.label;

				return (
					<span className={style.attributeOption}>
						<span className={style.attributeOptionLabel}>{attribute.label}</span>
						<span className={style.attributeOptionType}>{AttributeTypeLabel[attribute.type]}</span>
					</span>
				);
			}}
		/>
	);
});

export default AttributeSelect;
