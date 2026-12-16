import { memo } from "react";

import type { CardRefAttributeCheck } from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import style from "./condition_attribute_card_ref_preview.module.scss";

interface ConditionAttributeCardRefPreviewProps {
	check: CardRefAttributeCheck;
	sceneProfile: GameSceneProfile;
}

/** 卡牌引用属性存在性条件回显。 */
const ConditionAttributeCardRefPreview = memo(function ConditionAttributeCardRefPreview({
	check,
	sceneProfile,
}: ConditionAttributeCardRefPreviewProps) {
	const label = sceneProfile.attributeRecordById[check.attributeId]?.label ?? `属性 #${check.attributeId}`;

	return (
		<span className={style.conditionLeafPreviewCardRefAttributeCheck}>
			<span className={style.conditionLeafPreviewCardRefAttributeName}>{label}</span>
			<span className={style.conditionLeafPreviewCardRefAttributeValue}>{check.refValueExists ? "存在" : "不存在"}</span>
		</span>
	);
});

export default ConditionAttributeCardRefPreview;
