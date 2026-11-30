import { forwardRef, memo, useCallback, useImperativeHandle, useState } from "react";
import { Drawer } from "antd";

export interface ConditionExpressionDrawerHandle {
	create: () => void;
	edit: () => void;
	close: () => void;
}

/** 条件编辑占位 Drawer；当前只负责打开空抽屉。 */
const ConditionExpressionDrawer = memo(
	forwardRef<ConditionExpressionDrawerHandle>(function ConditionExpressionDrawer(_props, ref) {
		const [open, setOpen] = useState(false);
		const [editMode, setEditMode] = useState(false);

		const handleClose = useCallback(() => {
			setOpen(false);
		}, []);

		useImperativeHandle(
			ref,
			() => ({
				create() {
					setEditMode(false);
					setOpen(true);
				},
				edit() {
					setEditMode(true);
					setOpen(true);
				},
				close() {
					setOpen(false);
				},
			}),
			[],
		);

		return <Drawer title={editMode ? "编辑条件" : "新建条件"} open={open} onClose={handleClose} size={680} />;
	}),
);

export default ConditionExpressionDrawer;
