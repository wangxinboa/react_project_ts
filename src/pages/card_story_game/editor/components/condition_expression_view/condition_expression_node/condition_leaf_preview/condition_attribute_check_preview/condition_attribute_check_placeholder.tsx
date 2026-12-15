import { memo } from "react";

import style from "./condition_attribute_check_preview.module.scss";

/** 尚未实现的属性判断类型占位。 */
const ConditionAttributeCheckPlaceholder = memo(function ConditionAttributeCheckPlaceholder() {
	return <span className={style.conditionLeafPreviewAttributePlaceholder}>该属性判断暂未实现</span>;
});

export default ConditionAttributeCheckPlaceholder;
