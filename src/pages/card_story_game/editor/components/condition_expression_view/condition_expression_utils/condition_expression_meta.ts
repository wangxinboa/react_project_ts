import { CardType, ConditionGroupKind, ConditionNotKind, NumberComparator } from "../../../../card_story_game_types/index.ts";

export const NumberComparatorLabel: Record<NumberComparator, string> = {
	[NumberComparator.GT]: ">",
	[NumberComparator.GTE]: "≥",
	[NumberComparator.LT]: "<",
	[NumberComparator.LTE]: "≤",
	[NumberComparator.EQ]: "=",
};

export const NumberComparatorOptions = [
	{ value: NumberComparator.GT, label: NumberComparatorLabel[NumberComparator.GT] },
	{ value: NumberComparator.GTE, label: NumberComparatorLabel[NumberComparator.GTE] },
	{ value: NumberComparator.LT, label: NumberComparatorLabel[NumberComparator.LT] },
	{ value: NumberComparator.LTE, label: NumberComparatorLabel[NumberComparator.LTE] },
	{ value: NumberComparator.EQ, label: NumberComparatorLabel[NumberComparator.EQ] },
] as const;

export const ConditionKind = {
	CONDITION: "condition",
	AND: ConditionGroupKind.AND,
	OR: ConditionGroupKind.OR,
	NOT: ConditionNotKind.NOT,
} as const;

export type ConditionKind = (typeof ConditionKind)[keyof typeof ConditionKind];

export const ConditionKindLabel: Record<ConditionKind, string> = {
	[ConditionKind.CONDITION]: "普通",
	[ConditionKind.AND]: "AND",
	[ConditionKind.OR]: "OR",
	[ConditionKind.NOT]: "NOT",
};

export const ConditionKindOptions = [
	{ value: ConditionKind.CONDITION, label: ConditionKindLabel[ConditionKind.CONDITION] },
	{ value: ConditionKind.AND, label: ConditionKindLabel[ConditionKind.AND] },
	{ value: ConditionKind.OR, label: ConditionKindLabel[ConditionKind.OR] },
	{ value: ConditionKind.NOT, label: ConditionKindLabel[ConditionKind.NOT] },
] as const;

/** 目标卡属性存在性判断字段。 */
export const AttributeExistenceKey = {
	HAS_ATTRIBUTE: "hasAttribute",
	HAS_ATTRIBUTES: "hasAttributes",
	HAS_ANY_ATTRIBUTE: "hasAnyAttribute",
} as const;

export type AttributeExistenceKey =
	(typeof AttributeExistenceKey)[keyof typeof AttributeExistenceKey];

export const AttributeExistenceLabel: Record<AttributeExistenceKey, string> = {
	[AttributeExistenceKey.HAS_ATTRIBUTE]: "拥有属性",
	[AttributeExistenceKey.HAS_ATTRIBUTES]: "同时拥有",
	[AttributeExistenceKey.HAS_ANY_ATTRIBUTE]: "至少拥有其中之一",
};

/** 条件中的卡牌类型判断字段。 */
export const CardTypeConditionKey = {
	IS_CARD_TYPE: "isCardType",
	IS_ANY_CARD_TYPE: "isAnyCardType",
} as const;

export type CardTypeConditionKey =
	(typeof CardTypeConditionKey)[keyof typeof CardTypeConditionKey];

export const CardTypeConditionLabel: Record<CardTypeConditionKey, string> = {
	[CardTypeConditionKey.IS_CARD_TYPE]: "卡牌类型",
	[CardTypeConditionKey.IS_ANY_CARD_TYPE]: "属于任一卡牌类型",
};

export const CardTypeLabel: Record<CardType, string> = {
	[CardType.BEING]: "生灵",
	[CardType.ITEM]: "物品",
	[CardType.PLACE]: "地点",
	[CardType.PASSAGE]: "通道",
	[CardType.SKILL]: "技能卡",
};

export const CardTypeOptions: { value: CardType; label: string }[] = [
	{ value: CardType.BEING, label: CardTypeLabel[CardType.BEING] },
	{ value: CardType.ITEM, label: CardTypeLabel[CardType.ITEM] },
	{ value: CardType.PLACE, label: CardTypeLabel[CardType.PLACE] },
	{ value: CardType.PASSAGE, label: CardTypeLabel[CardType.PASSAGE] },
	{ value: CardType.SKILL, label: CardTypeLabel[CardType.SKILL] },
];
