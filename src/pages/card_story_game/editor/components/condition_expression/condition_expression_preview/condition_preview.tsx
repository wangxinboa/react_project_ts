import { memo } from "react";

import type { Condition } from "../../../../card_story_game_types/index.ts";
import ConditionDescPreview from "./condition_desc_preview/condition_desc_preview.tsx";
import style from "./condition_preview.module.scss";

interface ConditionPreviewProps {
	condition: Condition;
}

/** 叶子条件回显；目前只组合 desc。 */
const ConditionPreview = memo(function ConditionPreview({ condition }: ConditionPreviewProps) {
	return (
		<span className={style.conditionPreview}>
			<ConditionDescPreview desc={condition.desc} />
		</span>
	);
});

export default ConditionPreview;
