import { memo, useCallback } from "react";

import type {
	BaseNumberCheck,
	CardRefListAttributeCheck,
	ConditionExpression,
} from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionView from "../../../../condition_expression_view.tsx";
import ConditionComparisonsPreview from "../condition_comparisons_preview/condition_comparisons_preview.tsx";
import style from "./condition_card_ref_list_attribute_check_preview.module.scss";

const REFERENCED_CARD_TARGET_DESCRIPTION = "引用列表中的当前引用卡";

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
	const hasComparisons = comparisons.length > 0;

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

			{hasComparisons ? (
				<>
					{condition ? <span className={style.conditionLeafPreviewCardRefListMatchConditionPrefix}>中符合条件</span> : null}
					{condition ? (
						<ConditionExpressionView
							value={condition}
							sceneProfile={sceneProfile}
							targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
							onChange={handleConditionChange}
							onDelete={handleConditionDelete}
						/>
					) : null}
					<span className={style.conditionLeafPreviewCardRefListQuantityPrefix}>的匹配数量是否</span>
					<ConditionComparisonsPreview
						comparisons={comparisons}
						sceneProfile={sceneProfile}
						onChange={handleComparisonsChange}
					/>
				</>
			) : condition ? (
				<>
					<span className={style.conditionLeafPreviewCardRefListConditionOnlyPrefix}>中是否存在符合条件</span>
					<ConditionExpressionView
						value={condition}
						sceneProfile={sceneProfile}
						targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
						onChange={handleConditionChange}
						onDelete={handleConditionDelete}
					/>
					<span className={style.conditionLeafPreviewCardRefListConditionOnlySuffix}>的卡</span>
				</>
			) : null}
		</span>
	);
});

export default ConditionCardRefListAttributeCheckPreview;
