import { memo } from "react";

import type { BaseNumberCheck, ConditionExpression } from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionView from "../../../../condition_expression_view.tsx";
import ConditionComparisonsPreview from "../condition_comparisons_preview/condition_comparisons_preview.tsx";
import { CardRefListMatchMode } from "./condition_card_ref_list_match_mode.ts";
import type { CardRefListMatchMode as CardRefListMatchModeType } from "./condition_card_ref_list_match_mode.ts";
import style from "./condition_card_ref_list_attribute_check_preview.module.scss";

const REFERENCED_CARD_TARGET_DESCRIPTION = "引用列表中的当前引用卡";

interface ConditionCardRefListMatchContentProps {
	mode: CardRefListMatchModeType;
	condition?: ConditionExpression;
	comparisons: BaseNumberCheck[];
	sceneProfile: GameSceneProfile;
	onConditionChange: (condition: ConditionExpression) => void;
	onConditionDelete: () => void;
	onComparisonsChange: (comparisons: BaseNumberCheck[]) => void;
}

/** 按匹配模式组合卡牌引用列表的内容。 */
const ConditionCardRefListMatchContent = memo(function ConditionCardRefListMatchContent({
	mode,
	condition,
	comparisons,
	sceneProfile,
	onConditionChange,
	onConditionDelete,
	onComparisonsChange,
}: ConditionCardRefListMatchContentProps) {
	switch (mode) {
		case CardRefListMatchMode.BOTH:
			return (
				<>
					<span className={style.conditionLeafPreviewCardRefListMatchConditionPrefix}>中符合条件</span>
					<ConditionExpressionView
						value={condition}
						sceneProfile={sceneProfile}
						targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
						onChange={onConditionChange}
						onDelete={onConditionDelete}
					/>
					<span className={style.conditionLeafPreviewCardRefListQuantityPrefix}>的匹配数量是否</span>
					<ConditionComparisonsPreview
						comparisons={comparisons}
						sceneProfile={sceneProfile}
						onChange={onComparisonsChange}
					/>
				</>
			);
		case CardRefListMatchMode.COMPARISONS_ONLY:
			return (
				<>
					<span className={style.conditionLeafPreviewCardRefListCountPrefix}>的数量是否</span>
					<ConditionComparisonsPreview
						comparisons={comparisons}
						sceneProfile={sceneProfile}
						onChange={onComparisonsChange}
					/>
				</>
			);
		case CardRefListMatchMode.CONDITION_ONLY:
			return (
				<>
					<span className={style.conditionLeafPreviewCardRefListConditionOnlyPrefix}>中是否存在符合条件</span>
					<ConditionExpressionView
						value={condition}
						sceneProfile={sceneProfile}
						targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
						onChange={onConditionChange}
						onDelete={onConditionDelete}
					/>
					<span className={style.conditionLeafPreviewCardRefListConditionOnlySuffix}>的卡</span>
				</>
			);
		default:
			return (
				<span className={style.conditionLeafPreviewCardRefListWarning}>cardRefList 类型的条件属性检查格式有误</span>
			);
	}
});

export default ConditionCardRefListMatchContent;
