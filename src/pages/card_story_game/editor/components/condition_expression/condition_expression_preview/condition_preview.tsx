import { Fragment, memo } from "react";

import type { Condition } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckPreview from "./condition_attribute_check_preview/condition_attribute_check_preview.tsx";
import ConditionDescPreview from "./condition_desc_preview/condition_desc_preview.tsx";
import style from "./condition_preview.module.scss";

interface ConditionPreviewProps {
	condition: Condition;
	sceneProfile: GameSceneProfile;
}

/** 叶子条件回显；desc 和属性判断分行组合。 */
const ConditionPreview = memo(function ConditionPreview({ condition, sceneProfile }: ConditionPreviewProps) {
	return (
		<span className={style.conditionPreview}>
			{condition.desc ? <ConditionDescPreview desc={condition.desc} /> : null}

			{condition.attributes?.length ? (
				<span className={style.attributeList}>
					{condition.attributes.map((check, index) => (
						<Fragment key={`${check.type}-${check.attributeId}-${index}`}>
							{index > 0 ? <span className={style.separator}>；</span> : null}
							<ConditionAttributeCheckPreview check={check} sceneProfile={sceneProfile} />
						</Fragment>
					))}
				</span>
			) : null}
		</span>
	);
});

export default ConditionPreview;
