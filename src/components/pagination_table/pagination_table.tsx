import { memo, useCallback } from "react";
import { Pagination, Table } from "antd";
import type { TableColumnsType } from "antd";

import { PAGE_SIZE_OPTIONS } from "../../hooks/use_client_pagination.ts";
import style from "./pagination_table.module.scss";

interface PaginationTableProps<T extends { id: number }> {
	columns: TableColumnsType<T>;
	dataSource: T[];
	total: number;
	currentPage: number;
	pageSize: number;
	onPageChange: (page: number, pageSize: number) => void;
	emptyText: string;
}

function PaginationTableInner<T extends { id: number }>({
	columns,
	dataSource,
	total,
	currentPage,
	pageSize,
	onPageChange,
	emptyText,
}: PaginationTableProps<T>) {
	const showTotal = useCallback((totalCount: number) => `共 ${totalCount} 条`, []);

	return (
		<div className={style.tableCard}>
			<Table<T>
				className={style.tableWrap}
				rowKey="id"
				size="small"
				columns={columns}
				dataSource={dataSource}
				pagination={false}
				scroll={{ x: "max-content" }}
				locale={{ emptyText }}
			/>

			<Pagination
				className={style.paginationRow}
				current={currentPage}
				pageSize={pageSize}
				total={total}
				showSizeChanger
				pageSizeOptions={PAGE_SIZE_OPTIONS}
				showTotal={showTotal}
				onChange={onPageChange}
			/>
		</div>
	);
}

const PaginationTable = memo(PaginationTableInner) as typeof PaginationTableInner;

export default PaginationTable;
