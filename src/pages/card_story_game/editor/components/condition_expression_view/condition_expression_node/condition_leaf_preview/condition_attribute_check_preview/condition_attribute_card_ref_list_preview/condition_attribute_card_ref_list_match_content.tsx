import { memo } from "react";

import type { BaseNumberCheck, ConditionExpression } from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionView from "../../../../condition_expression_view.tsx";
import ConditionAttributeComparisonsPreview from "../condition_attribute_comparisons_preview/condition_attribute_comparisons_preview.tsx";
import { ConditionAttributeCardRefListMatchMode } from "./condition_attribute_card_ref_list_match_mode.ts";
import type { ConditionAttributeCardRefListMatchMode as ConditionAttributeCardRefListMatchModeType } from "./condition_attribute_card_ref_list_match_mode.ts";
import style from "./condition_attribute_card_ref_list_preview.module.scss";

const REFERENCED_CARD_TARGET_DESCRIPTION = "引用列表中的当前引用卡";

interface ConditionAttributeCardRefListMatchContentProps {
	mode: ConditionAttributeCardRefListMatchModeType;
	condition?: ConditionExpression;
	comparisons: BaseNumberCheck[];
	sceneProfile: GameSceneProfile;
	onConditionChange: (condition: ConditionExpression) => void;
	onConditionDelete: () => void;
	onComparisonsChange: (comparisons: BaseNumberCheck[]) => void;
}

/** 按匹配模式组合卡牌引用列表的内容。 */
const ConditionAttributeCardRefListMatchContent = memo(function ConditionAttributeCardRefListMatchContent({
	mode,
	condition,
	comparisons,
	sceneProfile,
	onConditionChange,
	onConditionDelete,
	onComparisonsChange,
}: ConditionAttributeCardRefListMatchContentProps) {
	switch (mode) {
		case ConditionAttributeCardRefListMatchMode.BOTH:
			return (
				<>
					<span className={style.conditionAttributeCardRefListPreviewMatchConditionPrefix}>中符合条件</span>
					<ConditionExpressionView
						value={condition}
						sceneProfile={sceneProfile}
						targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
						onChange={onConditionChange}
						onDelete={onConditionDelete}
					/>
					<span className={style.conditionAttributeCardRefListPreviewQuantityPrefix}>的匹配数量是否</span>
					<ConditionAttributeComparisonsPreview
						comparisons={comparisons}
						sceneProfile={sceneProfile}
						onChange={onComparisonsChange}
					/>
				</>
			);
		case ConditionAttributeCardRefListMatchMode.COMPARISONS_ONLY:
			return (
				<>
					<span className={style.conditionAttributeCardRefListPreviewCountPrefix}>的数量是否</span>
					<ConditionAttributeComparisonsPreview
						comparisons={comparisons}
						sceneProfile={sceneProfile}
						onChange={onComparisonsChange}
					/>
				</>
			);
		case ConditionAttributeCardRefListMatchMode.CONDITION_ONLY:
			return (
				<>
					<span className={style.conditionAttributeCardRefListPreviewConditionOnlyPrefix}>中是否存在符合条件</span>
					<ConditionExpressionView
						value={condition}
						sceneProfile={sceneProfile}
						targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
						onChange={onConditionChange}
						onDelete={onConditionDelete}
					/>
					<span className={style.conditionAttributeCardRefListPreviewConditionOnlySuffix}>的卡</span>
				</>
			);
		default:
			return (
				<span className={style.conditionAttributeCardRefListPreviewWarning}>cardRefList 类型的条件属性检查格式有误</span>
			);
	}
});

export default ConditionAttributeCardRefListMatchContent;
