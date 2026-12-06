import { forwardRef, memo, useCallback, useImperativeHandle, useState } from "react";
import { Button, Drawer, Form } from "antd";

import { TargetCardType } from "../../../card_story_game_types/index.ts";
import type {
	AttributeDefinition,
	CardTemplate,
	Condition,
	ConditionExpression,
	TagItem,
} from "../../../card_story_game_types/index.ts";
import type { EditorAttributeInfo } from "../../hooks/use_editor_attribute_info.ts";
import { FormMode } from "../../../../../utils/form_mode.ts";
import ConditionExpressionForm from "./condition_expression_form.tsx";
import style from "./condition_expression_drawer.module.scss";

export interface ConditionExpressionDrawerHandle {
	create: () => void;
	edit: (condition: ConditionExpression) => void;
	close: () => void;
}

interface ConditionExpressionDrawerProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	needTarget?: boolean;
	onSave: (condition: ConditionExpression) => boolean;
}

/** 条件编辑 Drawer；第一轮只编辑 desc 和数值属性条件。 */
const ConditionExpressionDrawer = memo(
	forwardRef<ConditionExpressionDrawerHandle, ConditionExpressionDrawerProps>(function ConditionExpressionDrawer(
		{ attributes, tags, cardTemplates, attributeInfo, needTarget = false, onSave },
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

		const handleApply = useCallback(async () => {
			try {
				await form.validateFields();
			} catch {
				return;
			}

			const values = form.getFieldsValue(true) as Condition;
			const condition: Condition = { ...values };

			if (needTarget) {
				condition.target = values.target ?? { card: TargetCardType.SOURCE_CARD };
			} else {
				delete condition.target;
			}

			if (onSave(condition)) {
				handleClose();
			}
		}, [form, handleClose, needTarget, onSave]);

		useImperativeHandle(
			ref,
			() => ({
				create() {
					setMode(FormMode.CREATE);
					setOpen(true);
				},
				edit(condition) {
					const editableCondition: Condition = "kind" in condition ? {} : condition;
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
						<Button onClick={handleClose}>取消</Button>
						<Button type="primary" onClick={handleApply}>
							应用条件
						</Button>
					</div>
				}
			>
				<ConditionExpressionForm
					form={form}
					attributes={attributes}
					tags={tags}
					cardTemplates={cardTemplates}
					attributeInfo={attributeInfo}
					needTarget={needTarget}
				/>
			</Drawer>
		);
	}),
);

export default ConditionExpressionDrawer;
