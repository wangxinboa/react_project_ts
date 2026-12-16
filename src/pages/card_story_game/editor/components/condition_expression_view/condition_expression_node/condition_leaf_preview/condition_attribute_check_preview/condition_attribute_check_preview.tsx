import { memo } from "react";

import { AttributeType } from "../../../../../../card_story_game_types/index.ts";
import type { AttributeCheck } from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckPlaceholder from "./condition_attribute_check_placeholder.tsx";
import ConditionAttributeCardRefPreview from "./condition_attribute_card_ref_preview/condition_attribute_card_ref_preview.tsx";
import ConditionAttributeCardRefListPreview from "./condition_attribute_card_ref_list_preview/condition_attribute_card_ref_list_preview.tsx";
import ConditionAttributeNumberPreview from "./condition_attribute_number_preview/condition_attribute_number_preview.tsx";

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
			return <ConditionAttributeNumberPreview check={check} sceneProfile={sceneProfile} onChange={onChange} />;
		case AttributeType.CARD_REF:
			return <ConditionAttributeCardRefPreview check={check} sceneProfile={sceneProfile} />;
		case AttributeType.CARD_REF_LIST:
			return <ConditionAttributeCardRefListPreview check={check} sceneProfile={sceneProfile} onChange={onChange} />;
		default:
			return <ConditionAttributeCheckPlaceholder />;
	}
});

export default ConditionAttributeCheckPreview;
