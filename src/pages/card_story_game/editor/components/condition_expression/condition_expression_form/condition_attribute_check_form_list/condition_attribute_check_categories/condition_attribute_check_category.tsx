import { memo } from "react";

import { AttributeType } from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCardRefForm from "./condition_attribute_card_ref_form/condition_attribute_card_ref_form.tsx";
import ConditionAttributeCardRefListForm from "./condition_attribute_card_ref_list_form/condition_attribute_card_ref_list_form.tsx";
import ConditionAttributeComparisonsFormList from "./condition_attribute_comparisons_form_list/condition_attribute_comparisons_form_list.tsx";
import ConditionAttributePlaceholder from "./condition_attribute_placeholder/condition_attribute_placeholder.tsx";

interface ConditionAttributeCheckCategoryProps {
	index: number;
	attributeType?: AttributeType;
	sceneProfile: GameSceneProfile;
}

/** 按属性检查类型渲染对应的判断编辑器。 */
const ConditionAttributeCheckCategory = memo(function ConditionAttributeCheckCategory({
	index,
	attributeType,
	sceneProfile,
}: ConditionAttributeCheckCategoryProps) {
	switch (attributeType) {
		case AttributeType.CARD_REF:
			return <ConditionAttributeCardRefForm index={index} />;
		case AttributeType.CARD_REF_LIST:
			return <ConditionAttributeCardRefListForm index={index} sceneProfile={sceneProfile} />;
		case AttributeType.BASE_NUMBER:
		case AttributeType.DERIVED_NUMBER:
		case undefined:
			return <ConditionAttributeComparisonsFormList namePrefix={[index]} sceneProfile={sceneProfile} />;
		default:
			return <ConditionAttributePlaceholder />;
	}
});

export default ConditionAttributeCheckCategory;
