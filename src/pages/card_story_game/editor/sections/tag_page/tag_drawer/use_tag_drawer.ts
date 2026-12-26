import { useCallback, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import type { FormInstance } from "antd";

import { TagKind } from "../../../../card_story_game_types/index.ts";
import type { TagItem } from "../../../../card_story_game_types/index.ts";
import { FormMode, isFormMode } from "../../../../../../utils/form_mode.ts";
import { registerSearchParamKey } from "../../../../../../utils/search_params.ts";

const TAG_DRAWER_QUERY_KEY = "editorTagDrawer";
const TAG_DRAWER_ID_QUERY_KEY = "editorTagId";

registerSearchParamKey(TAG_DRAWER_QUERY_KEY);
registerSearchParamKey(TAG_DRAWER_ID_QUERY_KEY);

interface UseTagDrawerOptions {
	form: FormInstance<TagItem>;
	tags: TagItem[];
	nextId: number;
}

function parseTagId(searchParams: URLSearchParams): number | null {
	const rawId = searchParams.get(TAG_DRAWER_ID_QUERY_KEY);
	if (rawId === null) return null;

	const id = Number(rawId);
	if (!Number.isInteger(id) || id <= 0) return null;

	return id;
}

function findTagById(tags: TagItem[], tagId: number | null): TagItem | null {
	if (tagId === null) return null;

	for (let i = 0; i < tags.length; i++) {
		if (tags[i].id === tagId) return tags[i];
	}

	return null;
}

/** 标签 Drawer 的 URL 状态、表单初始化与操作。 */
export function useTagDrawer({ form, tags, nextId }: UseTagDrawerOptions) {
	const [searchParams, setSearchParams] = useSearchParams();
	const requestedMode = searchParams.get(TAG_DRAWER_QUERY_KEY);
	const openTagDrawer = isFormMode(requestedMode);
	const mode = openTagDrawer ? requestedMode : FormMode.CREATE;
	const tagId = parseTagId(searchParams);
	const tag = findTagById(tags, tagId);
	// 抽屉只在首次从 URL 打开时初始化一次；后续 create/edit/copy 由操作函数初始化
	const hasInitializedDrawerRef = useRef(false);

	const setDrawerParams = useCallback(
		(nextMode: FormMode, nextTagId?: number) => {
			const nextParams = new URLSearchParams(searchParams);
			nextParams.set(TAG_DRAWER_QUERY_KEY, nextMode);

			if (nextTagId === undefined) {
				nextParams.delete(TAG_DRAWER_ID_QUERY_KEY);
			} else {
				nextParams.set(TAG_DRAWER_ID_QUERY_KEY, String(nextTagId));
			}

			if (nextParams.toString() === searchParams.toString()) return;
			setSearchParams(nextParams, { replace: true });
		},
		[searchParams, setSearchParams],
	);

	const clearDrawerParams = useCallback(() => {
		const nextParams = new URLSearchParams(searchParams);
		nextParams.delete(TAG_DRAWER_QUERY_KEY);
		nextParams.delete(TAG_DRAWER_ID_QUERY_KEY);

		if (nextParams.toString() === searchParams.toString()) return;
		setSearchParams(nextParams, { replace: true });
	}, [searchParams, setSearchParams]);

	const startCreateTag = useCallback(() => {
		hasInitializedDrawerRef.current = true;
		setDrawerParams(FormMode.CREATE);
		form.resetFields();
		form.setFieldsValue({ id: nextId, kind: TagKind.STATE } as TagItem);
	}, [form, nextId, setDrawerParams]);

	const startEditTag = useCallback(
		(nextTag: TagItem) => {
			hasInitializedDrawerRef.current = true;
			setDrawerParams(FormMode.EDIT, nextTag.id);
			form.resetFields();
			form.setFieldsValue({ ...nextTag, kind: nextTag.kind ?? TagKind.STATE });
		},
		[form, setDrawerParams],
	);

	const startCopyTag = useCallback(
		(nextTag: TagItem) => {
			hasInitializedDrawerRef.current = true;
			setDrawerParams(FormMode.COPY, nextTag.id);
			form.resetFields();
			form.setFieldsValue({ ...nextTag, id: nextId, kind: nextTag.kind ?? TagKind.STATE });
		},
		[form, nextId, setDrawerParams],
	);

	const closeTagDrawer = useCallback(() => {
		clearDrawerParams();
		form.resetFields();
	}, [clearDrawerParams, form]);

	// 首次挂载时读取初始 URL 状态；后续打开由 startCreate / startEdit / startCopy 显式初始化。
	useEffect(() => {
		if (hasInitializedDrawerRef.current || !openTagDrawer) return;

		hasInitializedDrawerRef.current = true;

		if (mode === FormMode.CREATE) {
			form.resetFields();
			form.setFieldsValue({ id: nextId, kind: TagKind.STATE } as TagItem);
			return;
		}

		if (!tag) {
			closeTagDrawer();
			return;
		}

		form.resetFields();
		form.setFieldsValue(
			mode === FormMode.COPY
				? { ...tag, id: nextId, kind: tag.kind ?? TagKind.STATE }
				: { ...tag, kind: tag.kind ?? TagKind.STATE },
		);
		// 空依赖是有意的：只在挂载时读取一次初始 URL 状态，不响应后续 URL 变化。
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return {
		openTagDrawer,
		mode,
		tag,
		startCreateTag,
		startEditTag,
		startCopyTag,
		closeTagDrawer,
	};
}
