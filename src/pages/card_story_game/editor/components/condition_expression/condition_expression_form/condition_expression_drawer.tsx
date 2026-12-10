import { forwardRef, memo, useCallback, useImperativeHandle, useState } from "react";
import { Button, Drawer, Form } from "antd";

import { isLogicCondition } from "../../../../card_story_game_types/index.ts";
import type { Condition, ConditionExpression } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { FormMode } from "../../../../../../utils/form_mode.ts";
import ConditionExpressionForm from "./condition_expression_form.tsx";
import style from "./condition_expression_drawer.module.scss";

export interface ConditionExpressionDrawerHandle {
	create: () => void;
	edit: (condition: ConditionExpression) => void;
	close: () => void;
}

interface ConditionExpressionDrawerProps {
	sceneProfile: GameSceneProfile;
	targetDescription?: string;
	onSave: (condition: ConditionExpression) => boolean;
}

/** 条件编辑 Drawer；第一轮只编辑 desc 和数值属性条件。 */
const ConditionExpressionDrawer = memo(
	forwardRef<ConditionExpressionDrawerHandle, ConditionExpressionDrawerProps>(function ConditionExpressionDrawer(
		{ sceneProfile, targetDescription, onSave },
		ref,
	) {
		const [form] = Form.useForm<Condition>();
		const [open, setOpen] = useState(false);
		const [mode, setMode] = useState<FormMode>(FormMode.CREATE);

		const title = mode === FormMode.EDIT ? "编辑条件" : "新建条件";

		const handleClose = useCallback(() => {
			setOpen(false);
			form.resetFields();
		}, [form]);

		const handlePrint = useCallback(() => {
			console.log("[ConditionExpressionDrawer] 当前表单数据", JSON.stringify(form.getFieldsValue(), null, 2));
		}, [form]);

		const handleApply = useCallback(async () => {
			try {
				await form.validateFields();
			} catch {
				return;
			}

			const values = form.getFieldsValue() as Condition;
			const condition: Condition = { ...values };

			if (onSave(condition)) {
				handleClose();
			}
		}, [form, handleClose, onSave]);

		useImperativeHandle(
			ref,
			() => ({
				create() {
					setMode(FormMode.CREATE);
					setOpen(true);
				},
				edit(condition) {
					const editableCondition: Condition = isLogicCondition(condition) ? {} : condition;
					form.setFieldsValue(editableCondition);
					setMode(FormMode.EDIT);
					setOpen(true);
				},
				close() {
					handleClose();
				},
			}),
			[form, handleClose],
		);

		return (
			<Drawer
				title={title}
				open={open}
				onClose={handleClose}
				size={680}
				footer={
					<div className={style.footer}>
						<Button onClick={handlePrint}>打印</Button>
						<Button onClick={handleClose}>取消</Button>
						<Button type="primary" onClick={handleApply}>
							应用条件
						</Button>
					</div>
				}
			>
				<ConditionExpressionForm form={form} sceneProfile={sceneProfile} targetDescription={targetDescription} />
			</Drawer>
		);
	}),
);

export default ConditionExpressionDrawer;
