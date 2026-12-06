import { memo, useCallback, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Select } from "antd";

import { FormulaOp, NumberComparator } from "../../../../card_story_game_types/index.ts";
import type {
	AttributeDefinition,
	BaseNumberCheck,
	CardTemplate,
	TagItem,
} from "../../../../card_story_game_types/index.ts";
import FormulaExpression from "../../formula_expression/formula_expression.tsx";
import { createFormula } from "../../formula_expression/formula_op_meta.ts";
import type { EditorAttributeInfo } from "../../../hooks/use_editor_attribute_info.ts";
import { NumberComparatorOptions } from "../condition_expression_meta.ts";
import style from "./condition_attribute_comparisons_form_list.module.scss";

interface ConditionAttributeComparisonsFormListProps {
	index: number;
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	onErrorsChange?: (errors: ReactNode[]) => void;
}

function validateComparisons(value?: BaseNumberCheck[]): Promise<void> {
	if (!value?.length) {
		return Promise.reject(new Error("请添加比较条件"));
	}
	return Promise.resolve();
}

interface ComparisonErrorsReporterProps {
	errors: ReactNode[];
	onErrorsChange?: (errors: ReactNode[]) => void;
}

/**
 * Form.List 的 errors 只能在 render callback 内读取，
 * 这里通过 effect 把它桥接给行组件，用于在行底部展示比较条件错误。
 */
const ComparisonErrorsReporter = memo(function ComparisonErrorsReporter({
	errors,
	onErrorsChange,
}: ComparisonErrorsReporterProps) {
	const previousErrorsKeyRef = useRef("");
	let errorsKey = "";
	for (const error of errors) {
		errorsKey += `${String(error)}\n`;
	}

	useEffect(() => {
		if (previousErrorsKeyRef.current === errorsKey) return;
		previousErrorsKeyRef.current = errorsKey;
		onErrorsChange?.(errors);
	}, [errors, errorsKey, onErrorsChange]);

	return null;
});

interface AddComparisonButtonProps {
	onAdd: (value: BaseNumberCheck) => void;
}

const AddComparisonButton = memo(function AddComparisonButton({ onAdd }: AddComparisonButtonProps) {
	const handleClick = useCallback(() => {
		onAdd({
			comparator: NumberComparator.GT,
			value: createFormula(FormulaOp.LITERAL),
		});
	}, [onAdd]);

	return (
		<Button className={style.addComparisonButton} type="text" icon={<PlusOutlined />} onClick={handleClick}>
			添加比较
		</Button>
	);
});

const ConditionAttributeComparisonsFormList = memo(function ConditionAttributeComparisonsFormList({
	index,
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
	onErrorsChange,
}: ConditionAttributeComparisonsFormListProps) {
	return (
		<Form.List
			name={[index, "comparisons"]}
			rules={[
				{
					validator: (_, value: BaseNumberCheck[] | undefined) => validateComparisons(value),
				},
			]}
		>
			{(fields, { add, remove }, { errors }) => (
				<>
					{fields.map((field) => (
						<div className={style.comparisonRow} key={field.key}>
							<Form.Item
								className={style.comparatorFormItem}
								name={[field.name, "comparator"]}
								rules={[{ required: true, message: "请选择比较符" }]}
							>
								<Select className={style.comparatorSelect} options={[...NumberComparatorOptions]} allowClear />
							</Form.Item>
							<Form.Item
								className={style.valueFormItem}
								name={[field.name, "value"]}
								rules={[{ required: true, message: "请选择数值" }]}
							>
								<FormulaExpression
									attributes={attributes}
									tags={tags}
									cardTemplates={cardTemplates}
									attributeInfo={attributeInfo}
								/>
							</Form.Item>
							{fields.length > 1 ? (
								<Button
									type="text"
									danger
									icon={<DeleteOutlined />}
									onClick={() => remove(field.name)}
									title="删除比较条件"
									aria-label="删除比较条件"
								/>
							) : null}
						</div>
					))}

					<ComparisonErrorsReporter errors={errors} onErrorsChange={onErrorsChange} />

					<AddComparisonButton onAdd={add} />
				</>
			)}
		</Form.List>
	);
});

export default ConditionAttributeComparisonsFormList;
