import { memo, useCallback } from "react";

import type {
	BaseNumberAttributeCheck,
	BaseNumberCheck,
	DerivedNumberAttributeCheck,
} from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionComparisonsPreview from "../condition_comparisons_preview/condition_comparisons_preview.tsx";
import style from "./condition_number_attribute_check_preview.module.scss";

interface ConditionNumberAttributeCheckPreviewProps {
	check: BaseNumberAttributeCheck | DerivedNumberAttributeCheck;
	sceneProfile: GameSceneProfile;
	onChange?: (check: BaseNumberAttributeCheck | DerivedNumberAttributeCheck) => void;
}

/** 基础 / 派生数值属性条件回显。 */
const ConditionNumberAttributeCheckPreview = memo(function ConditionNumberAttributeCheckPreview({
	check,
	sceneProfile,
	onChange,
}: ConditionNumberAttributeCheckPreviewProps) {
	const label = sceneProfile.attributeRecordById[check.attributeId]?.label ?? `属性 #${check.attributeId}`;

	const handleComparisonsChange = useCallback(
		(comparisons: BaseNumberCheck[]) => {
			onChange?.({ ...check, comparisons });
		},
		[check, onChange],
	);

	return (
		<span className={style.conditionLeafPreviewNumberAttributeCheck}>
			<span className={style.conditionLeafPreviewNumberAttributeName}>{label}</span>
			<ConditionComparisonsPreview
				comparisons={check.comparisons}
				sceneProfile={sceneProfile}
				onChange={handleComparisonsChange}
			/>
		</span>
	);
});

export default ConditionNumberAttributeCheckPreview;
