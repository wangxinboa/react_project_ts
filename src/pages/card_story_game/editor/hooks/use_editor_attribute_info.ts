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
	attributeRecordById: Record<AttributeDefinition["id"], AttributeDefinition>;
	/** key → 属性 id。key 是用户输入，使用无原型对象避免碰到 Object.prototype。 */
	attributeKeyRecord: Record<AttributeDefinition["key"], AttributeDefinition["id"]>;
	nextId: AttributeDefinition["id"];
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
		const attributeRecordById: Record<AttributeDefinition["id"], AttributeDefinition> = Object.create(null);
		const attributeKeyRecord: Record<AttributeDefinition["key"], AttributeDefinition["id"]> = Object.create(null);
		let nextId = 1;

		for (let i = 0; i < attributes.length; i++) {
			const attribute = attributes[i];
			allAttributes.push(attribute);
			attributeRecordById[attribute.id] = attribute;
			attributeKeyRecord[attribute.key] = attribute.id;
			if (attribute.id >= nextId) nextId = attribute.id + 1;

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
			attributeKeyRecord,
			nextId,
		};
	}, [attributes]);
}
