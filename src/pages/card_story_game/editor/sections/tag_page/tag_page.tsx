import { memo, useCallback, useRef } from "react";
import { App, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

import type { TagItem } from "../../../card_story_game_types/index.ts";
import { useClientPagination } from "../../../../../hooks/use_client_pagination.ts";
import type { EditorTagInfo } from "../../hooks/use_editor_tag_info.ts";
import TagDrawer from "./tag_drawer/tag_drawer.tsx";
import type { TagDrawerHandle } from "./tag_drawer/tag_drawer.tsx";
import TagTable from "./tag_table/tag_table.tsx";
import style from "./tag_page.module.scss";

interface TagPageProps {
	tagInfo: EditorTagInfo;
	onTagsChange: (updater: (prev: TagItem[]) => TagItem[]) => void;
}

function getNextId(tags: TagItem[]): number {
	let maxId = 0;
	for (let i = 0; i < tags.length; i++) {
		const tag = tags[i];
		if (tag.id > maxId) maxId = tag.id;
	}
	return maxId + 1;
}

/** 标签定义列表与编辑入口。 */
const TagPage = memo(function TagPage({ tagInfo, onTagsChange }: TagPageProps) {
	const { message } = App.useApp();
	const tags = tagInfo.tags;
	const drawerRef = useRef<TagDrawerHandle>(null);
	const {
		total,
		pageSize,
		currentPage,
		pagedItems: pagedTags,
		handlePageChange,
		resetPage,
	} = useClientPagination(tags);

	const handleStartCreate = useCallback(() => {
		drawerRef.current?.create();
	}, []);

	const handleStartEdit = useCallback((tag: TagItem) => {
		drawerRef.current?.edit(tag);
	}, []);

	const handleStartCopy = useCallback((tag: TagItem) => {
		drawerRef.current?.copy(tag);
	}, []);

	const handleDelete = useCallback(
		(tag: TagItem) => {
			onTagsChange((prev) => {
				const next: TagItem[] = [];

				for (let i = 0; i < prev.length; i++) {
					const item = prev[i];
					if (item.id !== tag.id) next.push(item);
				}

				return next;
			});
			message.success(`已删除标签：${tag.key}`);
		},
		[message, onTagsChange],
	);

	const handleFinishCreate = useCallback(
		(values: TagItem): boolean => {
			onTagsChange((prev) => [...prev, values]);
			message.success("标签已创建");
			resetPage();
			return true;
		},
		[message, onTagsChange, resetPage],
	);

	const handleFinishEdit = useCallback(
		(values: TagItem): boolean => {
			onTagsChange((prev) => {
				const next: TagItem[] = [];

				for (let i = 0; i < prev.length; i++) {
					const item = prev[i];
					next.push(item.id === values.id ? values : item);
				}

				return next;
			});
			message.success("标签已保存");
			return true;
		},
		[message, onTagsChange],
	);

	return (
		<section className={style.tagPage}>
			<div className={style.toolbar}>
				<span className={style.summary}>共 {tags.length} 个标签</span>
				<Button type="primary" icon={<PlusOutlined />} onClick={handleStartCreate}>
					新建标签
				</Button>
			</div>

			<TagTable
				tags={pagedTags}
				total={total}
				currentPage={currentPage}
				pageSize={pageSize}
				onPageChange={handlePageChange}
				onEdit={handleStartEdit}
				onCopy={handleStartCopy}
				onDelete={handleDelete}
			/>

			<TagDrawer
				ref={drawerRef}
				nextId={getNextId(tags)}
				tagInfo={tagInfo}
				finishCreate={handleFinishCreate}
				finishCopy={handleFinishCreate}
				finishEdit={handleFinishEdit}
			/>
		</section>
	);
});

export default TagPage;
