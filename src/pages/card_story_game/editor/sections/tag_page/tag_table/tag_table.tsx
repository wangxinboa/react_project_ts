import { memo, useMemo } from "react";
import { Tag } from "antd";
import type { TableColumnsType } from "antd";

import { TagKind } from "../../../../card_story_game_types/index.ts";
import type { TagItem } from "../../../../card_story_game_types/index.ts";
import PaginationTable from "../../../../../../components/pagination_table/pagination_table.tsx";
import { createRowActionsColumn } from "../../../../../../components/pagination_table/row_actions_column.tsx";
import { TagKindLabel } from "../tag_kind_meta.ts";

interface TagTableProps {
	tags: TagItem[];
	total: number;
	currentPage: number;
	pageSize: number;
	onPageChange: (page: number, pageSize: number) => void;
	onEdit: (tag: TagItem) => void;
	onCopy: (tag: TagItem) => void;
	onDelete: (tag: TagItem) => void;
}

/** 标签列表表格和分页。 */
const TagTable = memo(function TagTable({
	tags,
	total,
	currentPage,
	pageSize,
	onPageChange,
	onEdit,
	onCopy,
	onDelete,
}: TagTableProps) {
	const columns = useMemo<TableColumnsType<TagItem>>(
		() => [
			{
				title: "ID",
				dataIndex: "id",
				width: 80,
			},
			{
				title: "key",
				dataIndex: "key",
				width: 140,
			},
			{
				title: "desc",
				dataIndex: "desc",
				ellipsis: true,
				width: 280,
			},
			{
				title: "kind",
				dataIndex: "kind",
				width: 100,
				render: (kind?: TagKind) => (kind ? <Tag>{TagKindLabel[kind]}</Tag> : "—"),
			},
			createRowActionsColumn<TagItem>({
				entityName: "标签",
				onEdit,
				onCopy,
				onDelete,
			}),
		],
		[onCopy, onDelete, onEdit],
	);

	return (
		<PaginationTable<TagItem>
			columns={columns}
			dataSource={tags}
			total={total}
			currentPage={currentPage}
			pageSize={pageSize}
			onPageChange={onPageChange}
			emptyText="暂无标签"
		/>
	);
});

export default TagTable;
