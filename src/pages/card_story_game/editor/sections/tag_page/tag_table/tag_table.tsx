import { memo, useCallback, useMemo } from "react";
import { Button, Pagination, Popconfirm, Space, Table, Tag } from "antd";
import type { TableColumnsType } from "antd";
import { CopyOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";

import { TagKind } from "../../../../card_story_game_types/index.ts";
import type { TagItem } from "../../../../card_story_game_types/index.ts";
import { PAGE_SIZE_OPTIONS } from "../../../../../../hooks/use_client_pagination.ts";
import { TagKindLabel } from "../tag_kind_meta.ts";
import style from "./tag_table.module.scss";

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
	const showTotal = useCallback((totalCount: number) => `共 ${totalCount} 条`, []);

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
			{
				title: "操作",
				key: "actions",
				width: 220,
				fixed: "right",
				render: (_, tag) => (
					<Space size={0}>
						<Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(tag)}>
							编辑
						</Button>
						<Button type="link" size="small" icon={<CopyOutlined />} onClick={() => onCopy(tag)}>
							复制
						</Button>
						<Popconfirm
							title="确认删除这个标签？"
							description={tag.key}
							okText="删除"
							cancelText="取消"
							onConfirm={() => onDelete(tag)}
						>
							<Button type="link" danger size="small" icon={<DeleteOutlined />}>
								删除
							</Button>
						</Popconfirm>
					</Space>
				),
			},
		],
		[onCopy, onDelete, onEdit],
	);

	return (
		<div className={style.tableCard}>
			<div className={style.tableWrap}>
				<Table<TagItem>
					rowKey="id"
					size="small"
					columns={columns}
					dataSource={tags}
					pagination={false}
					scroll={{ x: "max-content" }}
					locale={{ emptyText: "暂无标签" }}
				/>
			</div>

			<div className={style.paginationRow}>
				<Pagination
					current={currentPage}
					pageSize={pageSize}
					total={total}
					showSizeChanger
					pageSizeOptions={PAGE_SIZE_OPTIONS}
					showTotal={showTotal}
					onChange={onPageChange}
				/>
			</div>
		</div>
	);
});

export default TagTable;
