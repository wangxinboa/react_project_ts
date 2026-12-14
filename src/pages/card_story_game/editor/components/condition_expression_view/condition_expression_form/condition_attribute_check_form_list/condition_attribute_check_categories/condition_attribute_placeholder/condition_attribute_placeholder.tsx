import { memo } from "react";

import style from "./condition_attribute_placeholder.module.scss";

/** 尚未实现编辑组件的属性条件占位。 */
const ConditionAttributePlaceholder = memo(function ConditionAttributePlaceholder() {
	return <div className={style.placeholder}>该属性类型条件编辑暂未实现</div>;
});

export default ConditionAttributePlaceholder;
