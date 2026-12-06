import { memo } from "react";

import type {
	AttributeDefinition,
	CardTemplate,
	Formula,
	TagItem,
} from "../../../card_story_game_types/index.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";
import FormulaAddExpression from "./formula_nodes/formula_add_expression.tsx";
import FormulaLiteralExpression from "./formula_nodes/formula_literal_expression.tsx";
import FormulaTypeSelect from "./formula_type_select.tsx";
import { FormulaOpLabel } from "./formula_op_meta.ts";
import type { EditorAttributeInfo } from "../../hooks/use_editor_attribute_info.ts";
import style from "./formula_expression.module.scss";

interface FormulaExpressionNodeProps {
	attributes: AttributeDefinition[];
	tags: TagItem[];
	cardTemplates: CardTemplate[];
	attributeInfo: EditorAttributeInfo;
	value: Formula;
	onChange?: (value: Formula) => void;
	onDelete?: () => void;
	hasCondition: boolean;
	onConditionClick: () => void;
	onTypeChange: (op: FormulaOp) => void;
}

/** 根据公式 op 渲染对应节点。 */
const FormulaExpressionNode = memo(function FormulaExpressionNode({
	attributes,
	tags,
	cardTemplates,
	attributeInfo,
	value,
	onChange,
	onDelete,
	hasCondition,
	onConditionClick,
	onTypeChange,
}: FormulaExpressionNodeProps) {
	switch (value.op) {
		case FormulaOp.LITERAL:
			return (
				<FormulaLiteralExpression
					value={value}
					onChange={onChange}
					onTypeChange={onTypeChange}
					onDelete={onDelete}
					hasCondition={hasCondition}
					onConditionClick={onConditionClick}
				/>
			);
		case FormulaOp.ADD:
			return (
				<FormulaAddExpression
					attributes={attributes}
					tags={tags}
					cardTemplates={cardTemplates}
					value={value as Formula & { op: typeof FormulaOp.ADD; args: Formula[] }}
					onChange={onChange}
					onTypeChange={onTypeChange}
					onDelete={onDelete}
					hasCondition={hasCondition}
					onConditionClick={onConditionClick}
					attributeInfo={attributeInfo}
				/>
			);
		default:
			return (
				<span className={style.formulaUnsupported}>
					<FormulaTypeSelect
						value={value.op}
						onChange={onTypeChange}
						onDelete={onDelete}
						hasCondition={hasCondition}
						onConditionClick={onConditionClick}
					/>
					<span className={style.formulaUnsupportedText}>(</span>
					<span className={style.formulaUnsupportedText}>暂不支持 {FormulaOpLabel[value.op]}</span>
					<span className={style.formulaUnsupportedText}>)</span>
				</span>
			);
	}
});

export default FormulaExpressionNode;
