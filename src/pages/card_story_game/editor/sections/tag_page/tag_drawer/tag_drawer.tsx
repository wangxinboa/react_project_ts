import { memo, useCallback } from "react";
import type { Ref } from "react";
import { Form } from "antd";

import type { TagItem } from "../../../../card_story_game_types/index.ts";
import SingleFormDrawer from "../../../../../../components/single_form_drawer/single_form_drawer.tsx";
import type {
	SingleFormDrawerHandle,
	SingleFormDrawerProps,
} from "../../../../../../components/single_form_drawer/single_form_drawer.tsx";
import { FormMode } from "../../../../../../utils/form_mode.ts";
import { registerSearchParamKey } from "../../../../../../utils/search_params.ts";
import type { EditorTagInfo } from "../../../hooks/use_editor_tag_info.ts";
import TagForm from "./tag_form.tsx";

const TAG_DRAWER_QUERY_KEY = "editorTagDrawer";
const TAG_DRAWER_ID_QUERY_KEY = "editorTagId";

registerSearchParamKey(TAG_DRAWER_QUERY_KEY);
registerSearchParamKey(TAG_DRAWER_ID_QUERY_KEY);

export type TagDrawerHandle = SingleFormDrawerHandle;

interface TagDrawerProps {
	tagInfo: EditorTagInfo;
	finishCreate: SingleFormDrawerProps<TagItem>["finishCreate"];
	finishCopy: SingleFormDrawerProps<TagItem>["finishCopy"];
	finishEdit: SingleFormDrawerProps<TagItem>["finishEdit"];
	ref?: Ref<TagDrawerHandle>;
}

/** 新建 / 编辑 / 复制标签抽屉。 */
const TagDrawer = memo(function TagDrawer({
	tagInfo,
	finishCreate,
	finishCopy,
	finishEdit,
	ref,
}: TagDrawerProps) {
	const [form] = Form.useForm<TagItem>();

	const getDataById = useCallback(
		(id: number, mode: FormMode) => {
			const data = tagInfo.tagRecordById[id] ?? null;
			if (!data) return null;
			return mode === FormMode.COPY ? { ...data, id: tagInfo.nextId } : data;
		},
		[tagInfo.tagRecordById, tagInfo.nextId],
	);

	const getTitle = useCallback((mode: FormMode, id: number | null) => {
		if (mode === FormMode.EDIT) {
			return `编辑标签 #${id ?? ""}`;
		}

		if (mode === FormMode.COPY) {
			return `复制标签 #${id ?? ""}`;
		}

		return "新建标签";
	}, []);

	return (
		<SingleFormDrawer<TagItem>
			ref={ref}
			form={form}
			formComponent={<TagForm form={form} tagInfo={tagInfo} />}
			modeKey={TAG_DRAWER_QUERY_KEY}
			idKey={TAG_DRAWER_ID_QUERY_KEY}
			getDataById={getDataById}
			getTitle={getTitle}
			finishCreate={finishCreate}
			finishEdit={finishEdit}
			finishCopy={finishCopy}
			size={780}
		/>
	);
});

export default TagDrawer;
