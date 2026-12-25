import { Fragment, memo, useCallback } from "react";

import type { AttributeCheck, BaseNumberCheck, Condition } from "../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckPreview from "./condition_attribute_check_preview/condition_attribute_check_preview.tsx";
import ConditionAttributeExistencePreview from "./condition_attribute_existence_preview/condition_attribute_existence_preview.tsx";
import ConditionCardTypePreview from "./condition_card_type_preview/condition_card_type_preview.tsx";
import ConditionDescPreview from "./condition_desc_preview/condition_desc_preview.tsx";
import ConditionWorldTimePreview from "./condition_world_time_preview/condition_world_time_preview.tsx";
import style from "./condition_leaf_preview.module.scss";
import spacingStyle from "../../../../styles/formula_and_condition/spacing.module.scss";

interface ConditionLeafPreviewProps {
	condition: Condition;
	sceneProfile: GameSceneProfile;
	onChange?: (condition: Condition) => void;
}

/** 叶子条件内容；desc 在上，世界时间、卡牌类型、属性存在性和属性判断在下方的 inline flow 中平铺。 */
const ConditionLeafPreview = memo(function ConditionLeafPreview({
	condition,
	sceneProfile,
	onChange,
}: ConditionLeafPreviewProps) {
	const handleAttributeChange = useCallback(
		(index: number, nextCheck: AttributeCheck) => {
			if (!condition.attributes) return;
			const nextAttributes = [...condition.attributes];
			nextAttributes[index] = nextCheck;
			onChange?.({ ...condition, attributes: nextAttributes });
		},
		[condition, onChange],
	);

	const handleWorldTimeChange = useCallback(
		(worldTime: BaseNumberCheck[]) => {
			onChange?.({ ...condition, worldTime });
		},
		[condition, onChange],
	);

	const hasWorldTimeCondition = Boolean(condition.worldTime?.length);
	const hasCardTypeCondition = condition.isCardType !== undefined || Boolean(condition.isAnyCardType?.length);
	const hasAttributeChecks = Boolean(condition.attributes?.length);
	const hasAttributeExistence = Boolean(
		condition.attributeExistence &&
			(condition.attributeExistence.hasAttribute !== undefined ||
				condition.attributeExistence.hasAttributes?.length ||
				condition.attributeExistence.hasAnyAttribute?.length),
	);
	const hasInlineContent =
		hasWorldTimeCondition || hasCardTypeCondition || hasAttributeExistence || hasAttributeChecks;
	const isEmpty = !condition.desc && !hasInlineContent;

	return (
		<span className={style.conditionLeafPreview}>
			{isEmpty ? (
				<span className={style.conditionLeafPreviewEmpty}>空条件</span>
			) : (
				<>
					{condition.desc ? <ConditionDescPreview desc={condition.desc} /> : null}

					{hasInlineContent ? (
						<span className={`${style.conditionLeafPreviewAttributeList} ${spacingStyle.expressionInlineFlow}`}>
							{hasWorldTimeCondition ? (
								<ConditionWorldTimePreview
									comparisons={condition.worldTime ?? []}
									sceneProfile={sceneProfile}
									onChange={handleWorldTimeChange}
								/>
							) : null}
							{hasWorldTimeCondition && (hasCardTypeCondition || hasAttributeExistence || hasAttributeChecks) ? (
								<span className={style.separator}>;</span>
							) : null}
							{hasCardTypeCondition ? <ConditionCardTypePreview value={condition} /> : null}
							{hasCardTypeCondition && (hasAttributeExistence || hasAttributeChecks) ? (
								<span className={style.separator}>;</span>
							) : null}
							{hasAttributeExistence && condition.attributeExistence ? (
								<ConditionAttributeExistencePreview
									value={condition.attributeExistence}
									sceneProfile={sceneProfile}
								/>
							) : null}
							{hasAttributeExistence && hasAttributeChecks ? <span className={style.separator}>;</span> : null}
							{condition.attributes?.map((check, index) => (
								<Fragment key={`${check.type}-${check.attributeId}-${index}`}>
									{index > 0 ? <span className={style.separator}>;</span> : null}
									<ConditionAttributeCheckPreview
										check={check}
										sceneProfile={sceneProfile}
										onChange={(nextCheck) => handleAttributeChange(index, nextCheck)}
									/>
								</Fragment>
							))}
						</span>
					) : null}
				</>
			)}
		</span>
	);
});

export default ConditionLeafPreview;
