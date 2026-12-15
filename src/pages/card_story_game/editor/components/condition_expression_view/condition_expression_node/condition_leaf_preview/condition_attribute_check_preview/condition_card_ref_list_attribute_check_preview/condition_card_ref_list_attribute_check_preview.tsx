import { memo, useCallback } from "react";

import type {
	BaseNumberCheck,
	CardRefListAttributeCheck,
	ConditionExpression,
} from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionCardRefListMatchContent from "./condition_card_ref_list_match_content.tsx";
import { getCardRefListMatchMode } from "./condition_card_ref_list_match_mode.ts";
import style from "./condition_card_ref_list_attribute_check_preview.module.scss";

interface ConditionCardRefListAttributeCheckPreviewProps {
	check: CardRefListAttributeCheck;
	sceneProfile: GameSceneProfile;
	onChange?: (check: CardRefListAttributeCheck) => void;
}

/** 卡牌引用列表的匹配条件与匹配数量回显。 */
const ConditionCardRefListAttributeCheckPreview = memo(function ConditionCardRefListAttributeCheckPreview({
	check,
	sceneProfile,
	onChange,
}: ConditionCardRefListAttributeCheckPreviewProps) {
	const label = sceneProfile.attributeRecordById[check.attributeId]?.label ?? `属性 #${check.attributeId}`;
	const comparisons = check.refListsMatch?.comparisons ?? [];
	const condition = check.refListsMatch?.condition;
	const mode = getCardRefListMatchMode(condition, comparisons);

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
		<span className={style.conditionLeafPreviewCardRefListAttributeCheck}>
			<span className={style.conditionLeafPreviewCardRefListAttributeName}>{label}</span>
			<ConditionCardRefListMatchContent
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

export default ConditionCardRefListAttributeCheckPreview;
