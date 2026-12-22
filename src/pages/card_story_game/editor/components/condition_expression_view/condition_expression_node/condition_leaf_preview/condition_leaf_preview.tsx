import { Fragment, memo, useCallback } from "react";
import { EditOutlined } from "@ant-design/icons";

import type { AttributeCheck, Condition } from "../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckPreview from "./condition_attribute_check_preview/condition_attribute_check_preview.tsx";
import ConditionDescPreview from "./condition_desc_preview/condition_desc_preview.tsx";
import style from "./condition_leaf_preview.module.scss";
import spacingStyle from "../../../../styles/formula_and_condition/spacing.module.scss";

interface ConditionLeafPreviewProps {
	condition: Condition;
	sceneProfile: GameSceneProfile;
	onChange?: (condition: Condition) => void;
	onRequestEditLeaf?: (condition: Condition, onSave: (condition: Condition) => void) => void;
}

/** 叶子条件内容；desc 和属性判断分行组合。 */
const ConditionLeafPreview = memo(function ConditionLeafPreview({
	condition,
	sceneProfile,
	onChange,
	onRequestEditLeaf,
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

	const handleRequestEdit = useCallback(() => {
		onRequestEditLeaf?.(condition, (nextCondition) => onChange?.(nextCondition));
	}, [condition, onChange, onRequestEditLeaf]);

	const hasAttributes = Boolean(condition.attributes?.length);
	const isEmpty = !condition.desc && !hasAttributes;

	return (
		<span className={style.conditionLeafPreview}>
			{isEmpty ? (
				<span className={style.conditionLeafPreviewEmpty}>空条件</span>
			) : (
				<>
					{condition.desc ? <ConditionDescPreview desc={condition.desc} /> : null}

					{hasAttributes ? (
						<span className={`${style.conditionLeafPreviewAttributeList} ${spacingStyle.expressionInlineFlow}`}>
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

			{onRequestEditLeaf ? (
				<span className={style.conditionLeafPreviewActions}>
					<button
						type="button"
						className={style.conditionLeafPreviewEdit}
						onClick={handleRequestEdit}
						title="编辑条件"
						aria-label="编辑条件"
					>
						<EditOutlined />
					</button>
				</span>
			) : null}
		</span>
	);
});

export default ConditionLeafPreview;
