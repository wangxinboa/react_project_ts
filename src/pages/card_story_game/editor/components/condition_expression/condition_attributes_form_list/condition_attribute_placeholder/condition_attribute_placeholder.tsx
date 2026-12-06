import { memo } from "react";

import { AttributeType } from "../../../../../card_story_game_types/index.ts";
import style from "./condition_attribute_placeholder.module.scss";

interface ConditionAttributePlaceholderProps {
	attributeType: typeof AttributeType.CARD_REF | typeof AttributeType.CARD_REF_LIST;
}

/** 卡牌引用类条件暂未实现时的占位内容。 */
const ConditionAttributePlaceholder = memo(function ConditionAttributePlaceholder({
	attributeType,
}: ConditionAttributePlaceholderProps) {
	const label = attributeType === AttributeType.CARD_REF ? "卡牌引用" : "卡牌引用列表";

	return <div className={style.placeholder}>{label}条件编辑暂未实现</div>;
});

export default ConditionAttributePlaceholder;
