import type { Formula } from "../../../card_story_game_types/index.ts";
import { FormulaOp } from "../../../card_story_game_types/index.ts";

export const FormulaOpLabel: Record<FormulaOp, string> = {
	[FormulaOp.LITERAL]: "固定数字",
	[FormulaOp.NUMBER_ATTRIBUTE_VALUE]: "读取属性",
	[FormulaOp.FLOOR]: "向下取整",
	[FormulaOp.ABS]: "绝对值",
	[FormulaOp.ADD]: "加法",
	[FormulaOp.SUB]: "减法",
	[FormulaOp.MUL]: "乘法",
	[FormulaOp.DIV]: "除法",
	[FormulaOp.CLAMP]: "钳制",
	[FormulaOp.MAX]: "最大值",
	[FormulaOp.MIN]: "最小值",
	[FormulaOp.NORMALIZE]: "归一化",
	[FormulaOp.REF_LISTS_ATTRIBUTE_SUM]: "引用列表属性求和",
	[FormulaOp.REF_LISTS_ATTRIBUTE_COUNT]: "引用列表数量",
	[FormulaOp.SELECT]: "选择",
};

export const FormulaOpOptions = [
	{ value: FormulaOp.LITERAL, label: FormulaOpLabel[FormulaOp.LITERAL] },
	{ value: FormulaOp.NUMBER_ATTRIBUTE_VALUE, label: FormulaOpLabel[FormulaOp.NUMBER_ATTRIBUTE_VALUE] },
	{ value: FormulaOp.FLOOR, label: FormulaOpLabel[FormulaOp.FLOOR] },
	{ value: FormulaOp.ABS, label: FormulaOpLabel[FormulaOp.ABS] },
	{ value: FormulaOp.ADD, label: FormulaOpLabel[FormulaOp.ADD] },
	{ value: FormulaOp.SUB, label: FormulaOpLabel[FormulaOp.SUB] },
	{ value: FormulaOp.MUL, label: FormulaOpLabel[FormulaOp.MUL] },
	{ value: FormulaOp.DIV, label: FormulaOpLabel[FormulaOp.DIV] },
	{ value: FormulaOp.CLAMP, label: FormulaOpLabel[FormulaOp.CLAMP] },
	{ value: FormulaOp.MAX, label: FormulaOpLabel[FormulaOp.MAX] },
	{ value: FormulaOp.MIN, label: FormulaOpLabel[FormulaOp.MIN] },
	{ value: FormulaOp.NORMALIZE, label: FormulaOpLabel[FormulaOp.NORMALIZE] },
	{ value: FormulaOp.REF_LISTS_ATTRIBUTE_SUM, label: FormulaOpLabel[FormulaOp.REF_LISTS_ATTRIBUTE_SUM] },
	{ value: FormulaOp.REF_LISTS_ATTRIBUTE_COUNT, label: FormulaOpLabel[FormulaOp.REF_LISTS_ATTRIBUTE_COUNT] },
	{ value: FormulaOp.SELECT, label: FormulaOpLabel[FormulaOp.SELECT] },
];

export function createFormula(op: FormulaOp): Formula {
	const literalZero: Formula = { op: FormulaOp.LITERAL, value: 0 };

	switch (op) {
		case FormulaOp.LITERAL:
			return { op: FormulaOp.LITERAL, value: 0 };
		case FormulaOp.ADD:
			return { op: FormulaOp.ADD, args: [literalZero, literalZero] };
		default:
			return { op: FormulaOp.LITERAL, value: 0 };
	}
}
