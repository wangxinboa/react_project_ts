import { memo } from "react";

import type {
	BaseNumberAttributeCheck,
	DerivedNumberAttributeCheck,
} from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionNumberComparisonsPreview from "./condition_number_comparisons_preview.tsx";
import style from "./condition_number_attribute_check_preview.module.scss";

interface ConditionNumberAttributeCheckPreviewProps {
	check: BaseNumberAttributeCheck | DerivedNumberAttributeCheck;
	sceneProfile: GameSceneProfile;
}

/** 基础 / 派生数值属性条件回显。 */
const ConditionNumberAttributeCheckPreview = memo(function ConditionNumberAttributeCheckPreview({
	check,
	sceneProfile,
}: ConditionNumberAttributeCheckPreviewProps) {
	const label = sceneProfile.attributeById[check.attributeId]?.label ?? `属性 #${check.attributeId}`;

	return (
		<span className={style.attributeCheck}>
			<span className={style.attributeName}>{label}</span>
			<ConditionNumberComparisonsPreview comparisons={check.comparisons} sceneProfile={sceneProfile} />
		</span>
	);
});

export default ConditionNumberAttributeCheckPreview;
