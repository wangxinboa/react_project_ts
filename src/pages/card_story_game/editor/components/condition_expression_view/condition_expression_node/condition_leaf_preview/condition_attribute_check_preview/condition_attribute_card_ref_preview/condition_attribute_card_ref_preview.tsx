import { memo } from "react";

import type { CardRefAttributeCheck } from "../../../../../../../card_story_game_types/index.ts";
import { getAttributeLabel } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import style from "./condition_attribute_card_ref_preview.module.scss";
import spacingStyle from "../../../../../../styles/formula_and_condition/spacing.module.scss";

interface ConditionAttributeCardRefPreviewProps {
	check: CardRefAttributeCheck;
	sceneProfile: GameSceneProfile;
}

/** 卡牌引用属性存在性条件回显。 */
const ConditionAttributeCardRefPreview = memo(function ConditionAttributeCardRefPreview({
	check,
	sceneProfile,
}: ConditionAttributeCardRefPreviewProps) {
	const label = getAttributeLabel(sceneProfile, check.attributeId);

	return (
		<span className={`${style.conditionAttributeCardRefPreview} ${spacingStyle.expressionInlineFlow}`}>
			<span className={style.conditionAttributeCardRefPreviewName}>{label}</span>
			<span className={style.conditionAttributeCardRefPreviewValue}>{check.refValueExists ? "存在" : "不存在"}</span>
		</span>
	);
});

export default ConditionAttributeCardRefPreview;
