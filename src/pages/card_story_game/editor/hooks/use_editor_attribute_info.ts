import { useMemo } from "react";

import { AttributeType } from "../../card_story_game_types/index.ts";
import type { AttributeDefinition } from "../../card_story_game_types/index.ts";

export interface EditorAttributeInfo {
	attributes: AttributeDefinition[];
	allAttributes: AttributeDefinition[];
	baseNumberAttributes: AttributeDefinition[];
	derivedNumberAttributes: AttributeDefinition[];
	cardRefAttributes: AttributeDefinition[];
	cardRefListAttributes: AttributeDefinition[];
	relationshipNumberAttributes: AttributeDefinition[];
	attributeRecordById: Record<number, AttributeDefinition>;
}

/** 在 editor 层集中生成属性分类数据。 */
export function useEditorAttributeInfo(attributes: AttributeDefinition[]): EditorAttributeInfo {
	return useMemo(() => {
		const allAttributes: AttributeDefinition[] = [];
		const baseNumberAttributes: AttributeDefinition[] = [];
		const derivedNumberAttributes: AttributeDefinition[] = [];
		const cardRefAttributes: AttributeDefinition[] = [];
		const cardRefListAttributes: AttributeDefinition[] = [];
		const relationshipNumberAttributes: AttributeDefinition[] = [];
		const attributeRecordById: Record<number, AttributeDefinition> = {};

		for (let i = 0; i < attributes.length; i++) {
			const attribute = attributes[i];
			allAttributes.push(attribute);
			attributeRecordById[attribute.id] = attribute;

			switch (attribute.type) {
				case AttributeType.BASE_NUMBER:
					baseNumberAttributes.push(attribute);
					break;
				case AttributeType.DERIVED_NUMBER:
					derivedNumberAttributes.push(attribute);
					break;
				case AttributeType.CARD_REF:
					cardRefAttributes.push(attribute);
					break;
				case AttributeType.CARD_REF_LIST:
					cardRefListAttributes.push(attribute);
					break;
				case AttributeType.RELATIONSHIP_NUMBER:
					relationshipNumberAttributes.push(attribute);
					break;
			}
		}

		return {
			attributes,
			allAttributes,
			baseNumberAttributes,
			derivedNumberAttributes,
			cardRefAttributes,
			cardRefListAttributes,
			relationshipNumberAttributes,
			attributeRecordById,
		};
	}, [attributes]);
}
