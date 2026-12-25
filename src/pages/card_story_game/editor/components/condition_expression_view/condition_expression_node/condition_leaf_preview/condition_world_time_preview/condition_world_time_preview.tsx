import { memo } from "react";

import type { BaseNumberCheck } from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionNumberComparisonsPreview from "../condition_number_comparisons_preview/condition_number_comparisons_preview.tsx";
import spacingStyle from "../../../../../styles/formula_and_condition/spacing.module.scss";
import style from "./condition_world_time_preview.module.scss";

interface ConditionWorldTimePreviewProps {
	comparisons: BaseNumberCheck[];
	sceneProfile: GameSceneProfile;
	onChange?: (comparisons: BaseNumberCheck[]) => void;
}

/** 条件的世界时间判断回显。 */
const ConditionWorldTimePreview = memo(function ConditionWorldTimePreview({
	comparisons,
	sceneProfile,
	onChange,
}: ConditionWorldTimePreviewProps) {
	return (
		<span className={`${style.conditionWorldTimePreview} ${spacingStyle.expressionInlineFlow}`}>
			<span className={style.conditionWorldTimePreviewLabel}>世界时间</span>
			<ConditionNumberComparisonsPreview
				comparisons={comparisons}
				sceneProfile={sceneProfile}
				onChange={onChange}
			/>
		</span>
	);
});

export default ConditionWorldTimePreview;
