import { useMemo } from "react";

import type { TagItem } from "../../card_story_game_types/index.ts";

export interface EditorTagInfo {
	tags: TagItem[];
	tagRecordById: Record<TagItem["id"], TagItem>;
	/** key → 标签 id。key 是用户输入，使用无原型对象避免碰到 Object.prototype。 */
	tagKeyRecord: Record<TagItem["key"], TagItem["id"]>;
	nextId: TagItem["id"];
}

/** 在 editor 层集中生成标签数据与 id 索引。 */
export function useEditorTagInfo(tags: TagItem[]): EditorTagInfo {
	return useMemo(() => {
		const tagRecordById: Record<TagItem["id"], TagItem> = Object.create(null);
		const tagKeyRecord: Record<TagItem["key"], TagItem["id"]> = Object.create(null);
		let nextId = 1;

		for (let i = 0; i < tags.length; i++) {
			const tag = tags[i];
			tagRecordById[tag.id] = tag;
			tagKeyRecord[tag.key] = tag.id;
			if (tag.id >= nextId) nextId = tag.id + 1;
		}

		return { tags, tagRecordById, tagKeyRecord, nextId };
	}, [tags]);
}
