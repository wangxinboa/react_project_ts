import type { TargetRef } from "../target_types/target_ref.ts";
import type { BaseNumberCheck } from "./base_number_check_types.ts";
import type { ConditionExpression } from "./condition_expression_types.ts";

/** 有向关系边：source → target。 */
export interface RelationshipRef {
	source: TargetRef;
	target: TargetRef;
}

/** 属性检查种类。 */
export const AttributeCheckType = {
	BASE_NUMBER: "baseNumber",
	DERIVED_NUMBER: "derivedNumber",
	RELATIONSHIP_NUMBER: "relationshipNumber",
	CARD_REF: "cardRef",
	CARD_REF_LIST: "cardRefList",
} as const;

export type AttributeCheckType = (typeof AttributeCheckType)[keyof typeof AttributeCheckType];

/** 卡牌基础数值属性比较。 */
export type BaseNumberAttributeCheck = {
	type: typeof AttributeCheckType.BASE_NUMBER;
	attributeId: number;
	comparisons: BaseNumberCheck[];
};

/** 卡牌派生数值属性比较。 */
export type DerivedNumberAttributeCheck = {
	type: typeof AttributeCheckType.DERIVED_NUMBER;
	attributeId: number;
	comparisons: BaseNumberCheck[];
};

/** 关系边数值属性比较。 */
export type RelationshipNumberAttributeCheck = {
	type: typeof AttributeCheckType.RELATIONSHIP_NUMBER;
	attributeId: number;
	relationship: RelationshipRef;
	comparisons: BaseNumberCheck[];
};

/** 卡牌引用属性存在性比较。 */
export type CardRefAttributeCheck = {
	type: typeof AttributeCheckType.CARD_REF;
	attributeId: number;
	refValueExists: boolean;
};

/** 卡牌引用列表匹配。 */
export type CardRefListAttributeCheck = {
	type: typeof AttributeCheckType.CARD_REF_LIST;
	attributeId: number;
	/** cardRefList 引用卡匹配；condition 内用 referencedCard 指向当前引用卡 */
	refListsMatch?: {
		condition?: ConditionExpression;
		/** 实际匹配数量需要满足的数值比较 */
		comparisons?: BaseNumberCheck[];
	};
};

/** 属性检查；判断具体属性的数值或引用关系。 */
export type AttributeCheck =
	| BaseNumberAttributeCheck
	| DerivedNumberAttributeCheck
	| RelationshipNumberAttributeCheck
	| CardRefAttributeCheck
	| CardRefListAttributeCheck;
