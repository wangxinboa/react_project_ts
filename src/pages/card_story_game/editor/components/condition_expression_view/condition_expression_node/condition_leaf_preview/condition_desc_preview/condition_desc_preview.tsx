import { memo } from "react";

import style from "./condition_desc_preview.module.scss";

interface ConditionDescPreviewProps {
	desc?: string;
}

/** 条件描述回显。 */
const ConditionDescPreview = memo(function ConditionDescPreview({ desc }: ConditionDescPreviewProps) {
	return <span className={style.conditionLeafPreviewDesc}>{desc}</span>;
});

export default ConditionDescPreview;
