import { useMemo } from "react";

import type { TagItem } from "../../card_story_game_types/index.ts";

export interface EditorTagInfo {
	tags: TagItem[];
	tagRecordById: Record<number, TagItem>;
}

/** 在 editor 层集中生成标签数据与 id 索引。 */
export function useEditorTagInfo(tags: TagItem[]): EditorTagInfo {
	return useMemo(() => {
		const tagRecordById: Record<number, TagItem> = {};

		for (let i = 0; i < tags.length; i++) {
			const tag = tags[i];
			tagRecordById[tag.id] = tag;
		}

		return { tags, tagRecordById };
	}, [tags]);
}
