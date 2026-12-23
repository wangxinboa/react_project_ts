import { memo, useCallback } from "react";

import type {
	BaseNumberAttributeCheck,
	BaseNumberCheck,
	DerivedNumberAttributeCheck,
} from "../../../../../../../card_story_game_types/index.ts";
import { getAttributeLabel } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeComparisonsPreview from "../condition_attribute_comparisons_preview/condition_attribute_comparisons_preview.tsx";
import style from "./condition_attribute_number_preview.module.scss";
import spacingStyle from "../../../../../../styles/formula_and_condition/spacing.module.scss";

interface ConditionAttributeNumberPreviewProps {
	check: BaseNumberAttributeCheck | DerivedNumberAttributeCheck;
	sceneProfile: GameSceneProfile;
	onChange?: (check: BaseNumberAttributeCheck | DerivedNumberAttributeCheck) => void;
}

/** 基础 / 派生数值属性条件回显。 */
const ConditionAttributeNumberPreview = memo(function ConditionAttributeNumberPreview({
	check,
	sceneProfile,
	onChange,
}: ConditionAttributeNumberPreviewProps) {
	const label = getAttributeLabel(sceneProfile, check.attributeId);

	const handleComparisonsChange = useCallback(
		(comparisons: BaseNumberCheck[]) => {
			onChange?.({ ...check, comparisons });
		},
		[check, onChange],
	);

	return (
		<span className={`${style.conditionAttributeNumberPreview} ${spacingStyle.expressionInlineFlow}`}>
			<span className={style.conditionAttributeNumberPreviewName}>{label}</span>
			<ConditionAttributeComparisonsPreview
				comparisons={check.comparisons}
				sceneProfile={sceneProfile}
				onChange={handleComparisonsChange}
			/>
		</span>
	);
});

export default ConditionAttributeNumberPreview;
