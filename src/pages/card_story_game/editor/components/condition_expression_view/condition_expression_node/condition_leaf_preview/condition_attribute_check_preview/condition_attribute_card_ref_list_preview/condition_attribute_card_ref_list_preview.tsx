import { memo, useCallback } from "react";

import type {
	BaseNumberCheck,
	CardRefListAttributeCheck,
	ConditionExpression,
} from "../../../../../../../card_story_game_types/index.ts";
import { getAttributeLabel } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCardRefListMatchContent from "./condition_attribute_card_ref_list_match_content.tsx";
import { getConditionAttributeCardRefListMatchMode } from "./condition_attribute_card_ref_list_match_mode.ts";
import style from "./condition_attribute_card_ref_list_preview.module.scss";
import spacingStyle from "../../../../../../styles/formula_and_condition/spacing.module.scss";

interface ConditionAttributeCardRefListPreviewProps {
	check: CardRefListAttributeCheck;
	sceneProfile: GameSceneProfile;
	onChange?: (check: CardRefListAttributeCheck) => void;
}

/** 卡牌引用列表的匹配条件与匹配数量回显。 */
const ConditionAttributeCardRefListPreview = memo(function ConditionAttributeCardRefListPreview({
	check,
	sceneProfile,
	onChange,
}: ConditionAttributeCardRefListPreviewProps) {
	const label = getAttributeLabel(sceneProfile, check.attributeId);
	const comparisons = check.refListsMatch?.comparisons ?? [];
	const condition = check.refListsMatch?.condition;
	const mode = getConditionAttributeCardRefListMatchMode(condition, comparisons);

	const handleConditionChange = useCallback(
		(nextCondition: ConditionExpression) => {
			const match = check.refListsMatch ?? {};
			onChange?.({
				...check,
				refListsMatch: { ...match, condition: nextCondition },
			});
		},
		[check, onChange],
	);

	const handleConditionDelete = useCallback(() => {
		if (!check.refListsMatch) return;
		const nextMatch = { ...check.refListsMatch };
		delete nextMatch.condition;
		onChange?.({ ...check, refListsMatch: nextMatch });
	}, [check, onChange]);

	const handleComparisonsChange = useCallback(
		(nextComparisons: BaseNumberCheck[]) => {
			const match = check.refListsMatch ?? {};
			onChange?.({
				...check,
				refListsMatch: { ...match, comparisons: nextComparisons },
			});
		},
		[check, onChange],
	);

	return (
		<span className={`${style.conditionAttributeCardRefListPreview} ${spacingStyle.expressionInlineFlow}`}>
			<span className={style.conditionAttributeCardRefListPreviewName}>{label}</span>
			<ConditionAttributeCardRefListMatchContent
				mode={mode}
				condition={condition}
				comparisons={comparisons}
				sceneProfile={sceneProfile}
				onConditionChange={handleConditionChange}
				onConditionDelete={handleConditionDelete}
				onComparisonsChange={handleComparisonsChange}
			/>
		</span>
	);
});

export default ConditionAttributeCardRefListPreview;
