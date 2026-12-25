import { Fragment, memo, useMemo } from "react";

import type { AttributeExistenceFields } from "../../../../../../card_story_game_types/index.ts";
import {
	getAttributeLabel,
	getAttributeLabels,
} from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { AttributeExistenceKey, AttributeExistenceLabel } from "../../../condition_expression_utils/condition_expression_meta.ts";
import spacingStyle from "../../../../../styles/formula_and_condition/spacing.module.scss";
import style from "./condition_attribute_existence_preview.module.scss";

interface ConditionAttributeExistencePreviewProps {
	value: AttributeExistenceFields;
	sceneProfile: GameSceneProfile;
}

interface AttributeExistenceClause {
	key: AttributeExistenceKey;
	value: string;
}

/** 条件目标卡的属性存在性判断回显。 */
const ConditionAttributeExistencePreview = memo(function ConditionAttributeExistencePreview({
	value,
	sceneProfile,
}: ConditionAttributeExistencePreviewProps) {
	const clauses = useMemo<AttributeExistenceClause[]>(() => {
		const nextClauses: AttributeExistenceClause[] = [];

		// hasAttribute：必须拥有指定属性
		if (value.hasAttribute !== undefined) {
			nextClauses.push({
				key: AttributeExistenceKey.HAS_ATTRIBUTE,
				value: getAttributeLabel(sceneProfile, value.hasAttribute),
			});
		}

		// hasAttributes：必须同时拥有这些属性
		if (value.hasAttributes?.length) {
			nextClauses.push({
				key: AttributeExistenceKey.HAS_ATTRIBUTES,
				value: getAttributeLabels(sceneProfile, value.hasAttributes),
			});
		}

		// hasAnyAttribute：至少拥有其中一个属性
		if (value.hasAnyAttribute?.length) {
			nextClauses.push({
				key: AttributeExistenceKey.HAS_ANY_ATTRIBUTE,
				value: getAttributeLabels(sceneProfile, value.hasAnyAttribute),
			});
		}

		return nextClauses;
	}, [value, sceneProfile]);

	if (clauses.length === 0) return null;

	return (
		<span className={`${style.conditionAttributeExistencePreview} ${spacingStyle.expressionInlineFlow}`}>
			{clauses.map((clause, index) => (
				<Fragment key={clause.key}>
					{index > 0 ? <span className={style.conditionAttributeExistencePreviewSeparator}>;</span> : null}
					<span className={style.conditionAttributeExistencePreviewItem}>
						{AttributeExistenceLabel[clause.key]}: {clause.value}
					</span>
				</Fragment>
			))}
		</span>
	);
});

export default ConditionAttributeExistencePreview;
