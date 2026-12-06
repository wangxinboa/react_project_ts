import { useMemo } from "react";

import { AttributeType } from "../../card_story_game_types/index.ts";
import type { AttributeDefinition } from "../../card_story_game_types/index.ts";
import { attributeLabel } from "../sections/attribute_page/attribute_type_meta.ts";

export interface AttributeSelectOption {
	value: number;
	label: string;
	type: AttributeType;
}

export interface EditorAttributeInfo {
	allOptions: AttributeSelectOption[];
	numericOptions: AttributeSelectOption[];
	baseNumberOptions: AttributeSelectOption[];
	derivedNumberOptions: AttributeSelectOption[];
	cardRefOptions: AttributeSelectOption[];
	cardRefListOptions: AttributeSelectOption[];
	relationshipNumberOptions: AttributeSelectOption[];
	attributeById: Record<number, AttributeDefinition>;
}

/** 在 editor 层集中生成各类型属性的下拉数据。 */
export function useEditorAttributeInfo(attributes: AttributeDefinition[]): EditorAttributeInfo {
	return useMemo(() => {
		const baseNumberOptions: AttributeSelectOption[] = [];
		const derivedNumberOptions: AttributeSelectOption[] = [];
		const cardRefOptions: AttributeSelectOption[] = [];
		const cardRefListOptions: AttributeSelectOption[] = [];
		const relationshipNumberOptions: AttributeSelectOption[] = [];
		const attributeById: Record<number, AttributeDefinition> = {};

		for (const attribute of attributes) {
			const option: AttributeSelectOption = {
				value: attribute.id,
				label: attributeLabel(attribute),
				type: attribute.type,
			};
			attributeById[attribute.id] = attribute;

			switch (attribute.type) {
				case AttributeType.BASE_NUMBER:
					baseNumberOptions.push(option);
					break;
				case AttributeType.DERIVED_NUMBER:
					derivedNumberOptions.push(option);
					break;
				case AttributeType.CARD_REF:
					cardRefOptions.push(option);
					break;
				case AttributeType.CARD_REF_LIST:
					cardRefListOptions.push(option);
					break;
				case AttributeType.RELATIONSHIP_NUMBER:
					relationshipNumberOptions.push(option);
					break;
			}
		}

		const numericOptions = [...baseNumberOptions, ...derivedNumberOptions];

		return {
			allOptions: [...numericOptions, ...cardRefOptions, ...cardRefListOptions, ...relationshipNumberOptions],
			numericOptions,
			baseNumberOptions,
			derivedNumberOptions,
			cardRefOptions,
			cardRefListOptions,
			relationshipNumberOptions,
			attributeById,
		};
	}, [attributes]);
}
