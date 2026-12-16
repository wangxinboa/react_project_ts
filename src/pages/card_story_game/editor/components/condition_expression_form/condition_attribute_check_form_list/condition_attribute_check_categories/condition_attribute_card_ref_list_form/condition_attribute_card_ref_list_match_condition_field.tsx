import { memo, useCallback } from "react";
import { Button } from "antd";

import type { ConditionExpression } from "../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionView from "../../../../condition_expression_view/condition_expression_view.tsx";
import { REFERENCED_CARD_TARGET_DESCRIPTION } from "./condition_attribute_card_ref_list_form_meta.ts";
import style from "./condition_attribute_card_ref_list_form.module.scss";

interface ConditionAttributeCardRefListMatchConditionFieldProps {
	value?: ConditionExpression;
	onChange?: (value: ConditionExpression | undefined) => void;
	sceneProfile: GameSceneProfile;
}

/** 引用卡匹配条件的表单值编辑器。 */
const ConditionAttributeCardRefListMatchConditionField = memo(function ConditionAttributeCardRefListMatchConditionField({
	value,
	onChange,
	sceneProfile,
}: ConditionAttributeCardRefListMatchConditionFieldProps) {
	const handleAdd = useCallback(() => {
		onChange?.({});
	}, [onChange]);

	const handleDelete = useCallback(() => {
		onChange?.(undefined);
	}, [onChange]);

	return (
		<div className={style.conditionField}>
			<span className={style.conditionLabel}>匹配条件</span>
			{value ? (
				<ConditionExpressionView
					value={value}
					onDelete={handleDelete}
					onChange={onChange}
					sceneProfile={sceneProfile}
					targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
				/>
			) : (
				<Button type="text" onClick={handleAdd}>
					添加匹配条件
				</Button>
			)}
		</div>
	);
});

export default ConditionAttributeCardRefListMatchConditionField;
