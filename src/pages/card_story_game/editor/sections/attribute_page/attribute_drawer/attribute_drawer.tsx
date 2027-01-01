import { memo, useCallback } from "react";
import type { Ref } from "react";
import { Form } from "antd";

import type { AttributeDefinition } from "../../../../card_story_game_types/index.ts";
import SingleFormDrawer from "../../../../../../components/single_form_drawer/single_form_drawer.tsx";
import type {
	SingleFormDrawerHandle,
	SingleFormDrawerProps,
} from "../../../../../../components/single_form_drawer/single_form_drawer.tsx";
import { FormMode } from "../../../../../../utils/form_mode.ts";
import { registerSearchParamKey } from "../../../../../../utils/search_params.ts";
import type { EditorAttributeInfo } from "../../../hooks/use_editor_attribute_info.ts";
import type { GameSceneProfileMap } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import AttributeForm from "./attribute_form.tsx";

const ATTRIBUTE_DRAWER_QUERY_KEY = "editorAttributeDrawer";
const ATTRIBUTE_DRAWER_ID_QUERY_KEY = "editorAttributeId";

registerSearchParamKey(ATTRIBUTE_DRAWER_QUERY_KEY);
registerSearchParamKey(ATTRIBUTE_DRAWER_ID_QUERY_KEY);

export type AttributeDrawerHandle = SingleFormDrawerHandle;

interface AttributeDrawerProps {
	attributeInfo: EditorAttributeInfo;
	sceneProfiles: GameSceneProfileMap;
	finishCreate: SingleFormDrawerProps<AttributeDefinition>["finishCreate"];
	finishCopy: SingleFormDrawerProps<AttributeDefinition>["finishCopy"];
	finishEdit: SingleFormDrawerProps<AttributeDefinition>["finishEdit"];
	ref?: Ref<AttributeDrawerHandle>;
}

/** 新建 / 编辑 / 复制属性抽屉。 */
const AttributeDrawer = memo(function AttributeDrawer({
	attributeInfo,
	sceneProfiles,
	finishCreate,
	finishCopy,
	finishEdit,
	ref,
}: AttributeDrawerProps) {
	const [form] = Form.useForm<AttributeDefinition>();

	const getDataById = useCallback(
		(id: number, mode: FormMode) => {
			const data = attributeInfo.attributeRecordById[id] ?? null;
			if (!data) return null;
			return mode === FormMode.COPY ? { ...data, id: attributeInfo.nextId } : data;
		},
		[attributeInfo.attributeRecordById, attributeInfo.nextId],
	);

	const getTitle = useCallback((mode: FormMode, id: number | null) => {
		if (mode === FormMode.EDIT) {
			return `编辑属性 #${id ?? ""}`;
		}

		if (mode === FormMode.COPY) {
			return `复制属性 #${id ?? ""}`;
		}

		return "新建属性";
	}, []);

	return (
		<SingleFormDrawer<AttributeDefinition>
			ref={ref}
			form={form}
			formComponent={
				<AttributeForm form={form} attributeInfo={attributeInfo} sceneProfiles={sceneProfiles} />
			}
			modeKey={ATTRIBUTE_DRAWER_QUERY_KEY}
			idKey={ATTRIBUTE_DRAWER_ID_QUERY_KEY}
			getDataById={getDataById}
			getTitle={getTitle}
			finishCreate={finishCreate}
			finishEdit={finishEdit}
			finishCopy={finishCopy}
			size={780}
		/>
	);
});

export default AttributeDrawer;
