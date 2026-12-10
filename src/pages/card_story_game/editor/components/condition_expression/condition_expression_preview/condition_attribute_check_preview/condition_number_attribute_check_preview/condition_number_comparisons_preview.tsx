import { Fragment, memo } from "react";

import type { BaseNumberCheck } from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { NumberComparatorLabel } from "../../../condition_expression_meta.ts";
import FormulaExpression from "../../../../formula_expression/formula_expression.tsx";
import style from "./condition_number_attribute_check_preview.module.scss";

interface ConditionNumberComparisonsPreviewProps {
	comparisons: BaseNumberCheck[];
	sceneProfile: GameSceneProfile;
}

/** 数值比较条件回显。 */
const ConditionNumberComparisonsPreview = memo(function ConditionNumberComparisonsPreview({
	comparisons,
	sceneProfile,
}: ConditionNumberComparisonsPreviewProps) {
	return (
		<span className={style.comparisonList}>
			{comparisons.map((comparison, index) => (
				<Fragment key={index}>
					{index > 0 ? <span className={style.separator}>且</span> : null}
					<span className={style.comparisonItem}>
						<span className={style.comparator}>{NumberComparatorLabel[comparison.comparator]}</span>
						{/* 当前编辑器的数值字段统一保存 Formula；暂未接通回写 */}
						<FormulaExpression value={comparison.value} sceneProfile={sceneProfile} />
					</span>
				</Fragment>
			))}
		</span>
	);
});

export default ConditionNumberComparisonsPreview;
