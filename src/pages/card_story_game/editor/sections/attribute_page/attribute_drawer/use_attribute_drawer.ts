import { useCallback, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import type { FormInstance } from "antd";

import { FormMode, isFormMode } from "../../../../../../utils/form_mode.ts";
import { registerSearchParamKey } from "../../../../../../utils/search_params.ts";
import type { AttributeDefinition } from "../../../../card_story_game_types/index.ts";
import type { EditorAttributeInfo } from "../../../hooks/use_editor_attribute_info.ts";

const ATTRIBUTE_DRAWER_QUERY_KEY = "editorAttributeDrawer";
const ATTRIBUTE_DRAWER_ID_QUERY_KEY = "editorAttributeId";

registerSearchParamKey(ATTRIBUTE_DRAWER_QUERY_KEY);
registerSearchParamKey(ATTRIBUTE_DRAWER_ID_QUERY_KEY);

interface UseAttributeDrawerOptions {
	form: FormInstance<AttributeDefinition>;
	attributeInfo: EditorAttributeInfo;
	nextId: number;
}

function parseAttributeId(searchParams: URLSearchParams): number | null {
	const rawId = searchParams.get(ATTRIBUTE_DRAWER_ID_QUERY_KEY);
	if (rawId === null) return null;

	const id = Number(rawId);
	if (!Number.isInteger(id) || id <= 0) return null;

	return id;
}

/** 属性 Drawer 的 URL 状态、表单初始化与操作。 */
export function useAttributeDrawer({ form, attributeInfo, nextId }: UseAttributeDrawerOptions) {
	const [searchParams, setSearchParams] = useSearchParams();
	const requestedMode = searchParams.get(ATTRIBUTE_DRAWER_QUERY_KEY);
	const openAttributeDrawer = isFormMode(requestedMode);
	const mode = openAttributeDrawer ? requestedMode : FormMode.CREATE;
	const attributeId = parseAttributeId(searchParams);
	const attribute = attributeId === null ? null : (attributeInfo.attributeRecordById[attributeId] ?? null);
	// 抽屉只在首次从 URL 打开时初始化一次；后续 create/edit/copy 由操作函数初始化
	const hasInitializedDrawerRef = useRef(false);

	const setDrawerParams = useCallback(
		(nextMode: FormMode, nextAttributeId?: number) => {
			const nextParams = new URLSearchParams(searchParams);
			nextParams.set(ATTRIBUTE_DRAWER_QUERY_KEY, nextMode);

			if (nextAttributeId === undefined) {
				nextParams.delete(ATTRIBUTE_DRAWER_ID_QUERY_KEY);
			} else {
				nextParams.set(ATTRIBUTE_DRAWER_ID_QUERY_KEY, String(nextAttributeId));
			}

			if (nextParams.toString() === searchParams.toString()) return;
			setSearchParams(nextParams, { replace: true });
		},
		[searchParams, setSearchParams],
	);

	const clearDrawerParams = useCallback(() => {
		const nextParams = new URLSearchParams(searchParams);
		nextParams.delete(ATTRIBUTE_DRAWER_QUERY_KEY);
		nextParams.delete(ATTRIBUTE_DRAWER_ID_QUERY_KEY);

		if (nextParams.toString() === searchParams.toString()) return;
		setSearchParams(nextParams, { replace: true });
	}, [searchParams, setSearchParams]);

	const startCreateAttribute = useCallback(() => {
		hasInitializedDrawerRef.current = true;
		setDrawerParams(FormMode.CREATE);
		form.resetFields();
		form.setFieldsValue({ id: nextId } as AttributeDefinition);
	}, [form, nextId, setDrawerParams]);

	const startEditAttribute = useCallback(
		(nextAttribute: AttributeDefinition) => {
			hasInitializedDrawerRef.current = true;
			setDrawerParams(FormMode.EDIT, nextAttribute.id);
			form.resetFields();
			form.setFieldsValue({ ...nextAttribute });
		},
		[form, setDrawerParams],
	);

	const startCopyAttribute = useCallback(
		(nextAttribute: AttributeDefinition) => {
			hasInitializedDrawerRef.current = true;
			setDrawerParams(FormMode.COPY, nextAttribute.id);
			form.resetFields();
			form.setFieldsValue({ ...nextAttribute, id: nextId });
		},
		[form, nextId, setDrawerParams],
	);

	const closeAttributeDrawer = useCallback(() => {
		clearDrawerParams();
		form.resetFields();
	}, [clearDrawerParams, form]);

	// 首次挂载时读取初始 URL 状态；后续打开由 startCreate / startEdit / startCopy 显式初始化。
	useEffect(() => {
		if (hasInitializedDrawerRef.current || !openAttributeDrawer) return;

		hasInitializedDrawerRef.current = true;

		if (mode === FormMode.CREATE) {
			form.resetFields();
			form.setFieldsValue({ id: nextId } as AttributeDefinition);
			return;
		}

		if (!attribute) {
			closeAttributeDrawer();
			return;
		}

		form.resetFields();
		form.setFieldsValue(mode === FormMode.COPY ? { ...attribute, id: nextId } : { ...attribute });
		// 空依赖是有意的：只在挂载时读取一次初始 URL 状态，不响应后续 URL 变化。
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return {
		openAttributeDrawer,
		mode,
		attribute,
		startCreateAttribute,
		startEditAttribute,
		startCopyAttribute,
		closeAttributeDrawer,
	};
}
