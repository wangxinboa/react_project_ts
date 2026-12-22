import { Fragment, memo, useCallback } from "react";

import type { BaseNumberCheck, Formula } from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { NumberComparatorLabel } from "../../../../condition_expression_meta.ts";
import FormulaView from "../../../../../formula_view/formula_view.tsx";
import style from "./condition_attribute_comparisons_preview.module.scss";
import spacingStyle from "../../../../../../styles/formula_and_condition_spacing.module.scss";

interface ConditionAttributeComparisonsPreviewProps {
	comparisons: BaseNumberCheck[];
	sceneProfile: GameSceneProfile;
	onChange?: (comparisons: BaseNumberCheck[]) => void;
}

/** 数字比较列表回显。 */
const ConditionAttributeComparisonsPreview = memo(function ConditionAttributeComparisonsPreview({
	comparisons,
	sceneProfile,
	onChange,
}: ConditionAttributeComparisonsPreviewProps) {
	const handleComparisonChange = useCallback(
		(index: number, value: Formula) => {
			if (!onChange) return;
			const nextComparisons = [...comparisons];
			nextComparisons[index] = { ...comparisons[index], value };
			onChange(nextComparisons);
		},
		[comparisons, onChange],
	);

	return (
		<span
			className={`${style.conditionAttributeComparisonsPreviewList} ${spacingStyle.expressionInlineFlow}`}
		>
			{comparisons.map((comparison, index) => (
				<Fragment key={index}>
					{index > 0 ? <span className={style.conditionAttributeComparisonsPreviewSeparator}>且</span> : null}
					<span
						className={`${style.conditionAttributeComparisonsPreviewItem} ${spacingStyle.expressionInlineFlow}`}
					>
						<span className={style.conditionAttributeComparisonsPreviewComparator}>
							{NumberComparatorLabel[comparison.comparator]}
						</span>
						<FormulaView
							value={comparison.value}
							sceneProfile={sceneProfile}
							onChange={(nextValue) => handleComparisonChange(index, nextValue)}
						/>
					</span>
				</Fragment>
			))}
		</span>
	);
});

export default ConditionAttributeComparisonsPreview;
