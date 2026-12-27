import { Button, Popconfirm, Space } from "antd";
import type { TableColumnType } from "antd";
import { CopyOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";

interface RowActionsColumnOptions<T extends { key: string }> {
	entityName: string;
	onEdit: (record: T) => void;
	onCopy: (record: T) => void;
	onDelete: (record: T) => void;
}

/** 列表通用的编辑 / 复制 / 删除操作列。 */
export function createRowActionsColumn<T extends { key: string }>({
	entityName,
	onEdit,
	onCopy,
	onDelete,
}: RowActionsColumnOptions<T>): TableColumnType<T> {
	return {
		title: "操作",
		key: "actions",
		width: 220,
		fixed: "right",
		render: (_, record) => (
			<Space size={0}>
				<Button type="link" size="small" icon={<EditOutlined />} onClick={() => onEdit(record)}>
					编辑
				</Button>
				<Button type="link" size="small" icon={<CopyOutlined />} onClick={() => onCopy(record)}>
					复制
				</Button>
				<Popconfirm
					title={`确认删除这个${entityName}？`}
					description={record.key}
					okText="删除"
					cancelText="取消"
					onConfirm={() => onDelete(record)}
				>
					<Button type="link" danger size="small" icon={<DeleteOutlined />}>
						删除
					</Button>
				</Popconfirm>
			</Space>
		),
	};
}
