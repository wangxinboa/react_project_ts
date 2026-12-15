import { memo } from "react";

import { AttributeType } from "../../../../../../card_story_game_types/index.ts";
import type { AttributeCheck } from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckPlaceholder from "./condition_attribute_check_placeholder.tsx";
import ConditionCardRefAttributeCheckPreview from "./condition_card_ref_attribute_check_preview/condition_card_ref_attribute_check_preview.tsx";
import ConditionCardRefListAttributeCheckPreview from "./condition_card_ref_list_attribute_check_preview/condition_card_ref_list_attribute_check_preview.tsx";
import ConditionNumberAttributeCheckPreview from "./condition_number_attribute_check_preview/condition_number_attribute_check_preview.tsx";

interface ConditionAttributeCheckPreviewProps {
	check: AttributeCheck;
	sceneProfile: GameSceneProfile;
	onChange?: (check: AttributeCheck) => void;
}

/** 属性条件回显分发；未实现的类型显示占位。 */
const ConditionAttributeCheckPreview = memo(function ConditionAttributeCheckPreview({
	check,
	sceneProfile,
	onChange,
}: ConditionAttributeCheckPreviewProps) {
	switch (check.type) {
		case AttributeType.BASE_NUMBER:
		case AttributeType.DERIVED_NUMBER:
			return <ConditionNumberAttributeCheckPreview check={check} sceneProfile={sceneProfile} onChange={onChange} />;
		case AttributeType.CARD_REF:
			return <ConditionCardRefAttributeCheckPreview check={check} sceneProfile={sceneProfile} />;
		case AttributeType.CARD_REF_LIST:
			return <ConditionCardRefListAttributeCheckPreview check={check} sceneProfile={sceneProfile} onChange={onChange} />;
		default:
			return <ConditionAttributeCheckPlaceholder />;
	}
});

export default ConditionAttributeCheckPreview;
