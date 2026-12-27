import { forwardRef, memo, useCallback, useImperativeHandle, useMemo } from "react";
import { Button, Drawer, Form, Input, Select } from "antd";

import type { TagItem } from "../../../../card_story_game_types/index.ts";
import { FormMode } from "../../../../../../utils/form_mode.ts";
import CustomInput from "../../../../../../components/custom_input/custom_input.tsx";
import CustomTextArea from "../../../../../../components/custom_text_area/custom_text_area.tsx";
import type { EditorTagInfo } from "../../../hooks/use_editor_tag_info.ts";
import { TagKindOptions } from "../tag_kind_meta.ts";
import { useTagDrawer } from "./use_tag_drawer.ts";
import style from "./tag_drawer.module.scss";

export interface TagDrawerHandle {
	create: () => void;
	edit: (tag: TagItem) => void;
	copy: (tag: TagItem) => void;
	close: () => void;
}

interface TagDrawerProps {
	nextId: number;
	tagInfo: EditorTagInfo;
	finishCreate: (values: TagItem) => boolean;
	finishCopy: (values: TagItem, tag: TagItem) => boolean;
	finishEdit: (values: TagItem, tag: TagItem) => boolean;
}

/** 新建 / 编辑 / 复制标签抽屉。 */
const TagDrawer = memo(
	forwardRef<TagDrawerHandle, TagDrawerProps>(function TagDrawer(
		{ nextId, tagInfo, finishCreate, finishCopy, finishEdit },
		ref,
	) {
		const [form] = Form.useForm<TagItem>();
		const tags = tagInfo.tags;
		const {
			openTagDrawer,
			closeTagDrawer,
			mode,
			tag,
			startCreateTag,
			startEditTag,
			startCopyTag,
		} = useTagDrawer({ form, tagInfo, nextId });

		const existingKeys = useMemo(() => {
			const keys: string[] = [];

			for (let i = 0; i < tags.length; i++) {
				const item = tags[i];
				if (mode === FormMode.EDIT && item.id === tag?.id) continue;
				keys.push(item.key);
			}

			return keys;
		}, [tags, tag, mode]);

		const title = useMemo(() => {
			if (mode === FormMode.EDIT) {
				return `编辑标签 #${tag?.id ?? ""}`;
			}

			if (mode === FormMode.COPY) {
				return `复制标签 #${tag?.id ?? ""}`;
			}

			return "新建标签";
		}, [tag, mode]);

		const handleConfirm = useCallback(async () => {
			try {
				const values = await form.validateFields();
				let accepted = false;

				if (mode === FormMode.CREATE) {
					accepted = finishCreate(values);
				} else if (mode === FormMode.EDIT && tag) {
					accepted = finishEdit(values, tag);
				} else if (mode === FormMode.COPY && tag) {
					accepted = finishCopy(values, tag);
				}

				if (accepted) closeTagDrawer();
			} catch {
				// 字段错误由 Form.Item 展示，Drawer 保持打开
			}
		}, [closeTagDrawer, finishCopy, finishCreate, finishEdit, form, mode, tag]);

		useImperativeHandle(
			ref,
			() => ({
				create: startCreateTag,
				edit: startEditTag,
				copy: startCopyTag,
				close: closeTagDrawer,
			}),
			[closeTagDrawer, startCopyTag, startCreateTag, startEditTag],
		);

		return (
			<Drawer
				title={title}
				open={openTagDrawer}
				onClose={closeTagDrawer}
				size={780}
				footer={
					<div className={style.footer}>
						<Button onClick={closeTagDrawer}>取消</Button>
						<Button type="primary" onClick={handleConfirm}>
							保存
						</Button>
					</div>
				}
			>
				<Form<TagItem>
					form={form}
					initialValues={{ id: nextId }}
					layout="horizontal"
					labelAlign="left"
					labelCol={{ flex: "72px" }}
					wrapperCol={{ flex: 1 }}
					colon={false}
				>
					<Form.Item name="id" label="ID">
						<Input disabled />
					</Form.Item>

					<Form.Item
						name="key"
						label="key"
						rules={[
							{ required: true, message: "请输入 key" },
							{
								validator: (_, value: string) => {
									if (!value || !existingKeys.includes(value)) {
										return Promise.resolve();
									}
									return Promise.reject(new Error("key 已存在"));
								},
							},
						]}
					>
						<CustomInput placeholder="例如 食物" />
					</Form.Item>

					<Form.Item name="kind" label="kind" rules={[{ required: true, message: "请选择标签类型" }]}>
						<Select options={TagKindOptions} />
					</Form.Item>

					<Form.Item name="desc" label="desc">
						<CustomTextArea rows={3} placeholder="给编辑者看的说明" />
					</Form.Item>
				</Form>
			</Drawer>
		);
	}),
);

export default TagDrawer;
