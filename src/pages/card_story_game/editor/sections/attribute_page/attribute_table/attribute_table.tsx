import { memo, useMemo } from "react";
import { Tag } from "antd";
import type { TableColumnsType } from "antd";

import type { AttributeDefinition } from "../../../../card_story_game_types/index.ts";
import type { AttributeType } from "../../../../card_story_game_types/index.ts";
import PaginationTable from "../../../../../../components/pagination_table/pagination_table.tsx";
import { createRowActionsColumn } from "../../../../../../components/pagination_table/row_actions_column.tsx";
import { AttributeTypeLabel } from "../attribute_type_meta.ts";

interface AttributeTableProps {
	attributes: AttributeDefinition[];
	total: number;
	currentPage: number;
	pageSize: number;
	onPageChange: (page: number, pageSize: number) => void;
	onEdit: (attribute: AttributeDefinition) => void;
	onCopy: (attribute: AttributeDefinition) => void;
	onDelete: (attribute: AttributeDefinition) => void;
}

/** 属性列表表格和分页。 */
const AttributeTable = memo(function AttributeTable({
	attributes,
	total,
	currentPage,
	pageSize,
	onPageChange,
	onEdit,
	onCopy,
	onDelete,
}: AttributeTableProps) {
	const columns = useMemo<TableColumnsType<AttributeDefinition>>(
		() => [
			{
				title: "ID",
				dataIndex: "id",
				width: 80,
			},
			{
				title: "key",
				dataIndex: "key",
				width: 80,
			},
			{
				title: "label",
				dataIndex: "label",
				width: 120,
				render: (label?: string) => label || "—",
			},
			{
				title: "desc",
				dataIndex: "desc",
				ellipsis: true,
				width: 200,
			},
			{
				title: "type",
				dataIndex: "type",
				width: 80,
				render: (type: AttributeType) => <Tag>{AttributeTypeLabel[type]}</Tag>,
			},
			createRowActionsColumn<AttributeDefinition>({
				entityName: "属性",
				onEdit,
				onCopy,
				onDelete,
			}),
		],
		[onCopy, onDelete, onEdit],
	);

	return (
		<PaginationTable<AttributeDefinition>
			columns={columns}
			dataSource={attributes}
			total={total}
			currentPage={currentPage}
			pageSize={pageSize}
			onPageChange={onPageChange}
			emptyText="暂无属性"
		/>
	);
});

export default AttributeTable;
