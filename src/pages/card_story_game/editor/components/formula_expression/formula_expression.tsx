import { memo, useCallback, useRef } from "react";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

import type { AttributeDefinition, CardTemplate, ConditionExpression, Formula, TagItem } from "../../../card_story_game_types/index.ts";
import type { EditorAttributeInfo } from "../../use_editor_attribute_info.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";
import ConditionExpressionDrawer from "../condition_expression/condition_expression_drawer.tsx";
import type { ConditionExpressionDrawerHandle } from "../condition_expression/condition_expression_drawer.tsx";
import FormulaExpressionNode from "./formula_expression_node.tsx";
import { createFormula } from "./formula_op_meta.ts";
import style from "./formula_expression.module.scss";

interface FormulaExpressionProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	value?: Formula;
	onChange?: (value: Formula) => void;
	onDelete?: () => void;
}

/** 公式表达式入口；条件当前只展示空骨架。 */
const FormulaExpression = memo(function FormulaExpression({
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
	value,
	onChange,
	onDelete,
}: FormulaExpressionProps) {
	const conditionDrawerRef = useRef<ConditionExpressionDrawerHandle>(null);

	const handleTypeChange = useCallback(
		(op: FormulaOp) => {
			const next = createFormula(op);
			if (value?.condition) next.condition = value.condition;
			onChange?.(next);
		},
		[onChange, value],
	);

	const hasCondition = Boolean(value?.condition);

	const handleOpenCondition = useCallback(() => {
		if (value?.condition) {
			conditionDrawerRef.current?.edit(value.condition);
			return;
		}

		conditionDrawerRef.current?.create();
	}, [value?.condition]);

	const handleDeleteCondition = useCallback(() => {
		if (!value) return;
		const next = { ...value };
		delete next.condition;
		onChange?.(next);
	}, [onChange, value]);

	const handleSaveCondition = useCallback(
		(condition: ConditionExpression) => {
			if (!value) return false;
			onChange?.({ ...value, condition });
			return true;
		},
		[onChange, value],
	);

	if (!value) {
		return <span className={style.formulaEmpty}>暂无公式</span>;
	}

	return (
		<>
			{value?.condition ? (
				<span className={style.formulaNode}>
					<span className={style.formulaConditionHeader}>
						<span className={style.formulaNodeOpenBracket}>[</span>
						<FormulaExpressionNode
							attributes={attributes}
							tags={tags}
							cardTemplates={cardTemplates}
							attributeInfo={attributeInfo}
							value={value}
							onChange={onChange}
							onDelete={onDelete}
							hasCondition={hasCondition}
							onConditionClick={handleOpenCondition}
							onTypeChange={handleTypeChange}
						/>
						<span className={style.formulaCondition}>
							<span className={style.formulaNodeCloseBracket}>]</span>
							<span className={style.formulaConditionKeywordControl} data-formula-condition-control>
								<span className={style.formulaConditionKeyword}>condition</span>
								<span className={style.formulaConditionActions}>
									<button
										type="button"
										className={style.formulaConditionEdit}
										onClick={handleOpenCondition}
										title="编辑条件"
										aria-label="编辑条件"
									>
										<EditOutlined />
									</button>
									<button
										type="button"
										className={style.formulaConditionDelete}
										onClick={handleDeleteCondition}
										title="删除条件"
										aria-label="删除条件"
									>
										<DeleteOutlined />
									</button>
								</span>
							</span>
							<span className={style.formulaConditionOpenParen}>(</span>
						</span>
						<span className={style.formulaConditionEmpty} />
						<span className={style.formulaConditionCloseParen}>)</span>
					</span>
				</span>
			) : (
				<span className={style.formulaNode}>
					<FormulaExpressionNode
						attributes={attributes}
						tags={tags}
						cardTemplates={cardTemplates}
						attributeInfo={attributeInfo}
						value={value}
						onChange={onChange}
						onDelete={onDelete}
						hasCondition={hasCondition}
						onConditionClick={handleOpenCondition}
						onTypeChange={handleTypeChange}
					/>
				</span>
			)}
			<ConditionExpressionDrawer
				ref={conditionDrawerRef}
				attributes={attributes}
				tags={tags}
				cardTemplates={cardTemplates}
				attributeInfo={attributeInfo}
				needTarget={false}
				onSave={handleSaveCondition}
			/>
		</>
	);
});

export default FormulaExpression;
