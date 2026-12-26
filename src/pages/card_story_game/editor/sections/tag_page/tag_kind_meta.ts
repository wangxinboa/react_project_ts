import { TagKind } from "../../../card_story_game_types/index.ts";

/** 标签类型的中文名称，表格和下拉共用。 */
export const TagKindLabel: Record<TagKind, string> = {
	[TagKind.STATE]: "状态标签",
	[TagKind.DERIVED]: "派生标签",
};

export const TagKindOptions = [
	{ value: TagKind.STATE, label: TagKindLabel[TagKind.STATE] },
	{ value: TagKind.DERIVED, label: TagKindLabel[TagKind.DERIVED] },
];
