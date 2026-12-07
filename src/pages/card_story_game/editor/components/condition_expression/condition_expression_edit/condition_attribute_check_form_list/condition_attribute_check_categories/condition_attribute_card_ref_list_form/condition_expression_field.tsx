import { memo, useCallback, useRef } from "react";
import { Button } from "antd";

import type { ConditionExpression } from "../../../../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionExpressionDrawer from "../../../condition_expression_drawer.tsx";
import type { ConditionExpressionDrawerHandle } from "../../../condition_expression_drawer.tsx";
import { REFERENCED_CARD_TARGET_DESCRIPTION } from "./condition_attribute_card_ref_list_form_meta.ts";
import ConditionExpressionPreview from "../../../../condition_expression_display/condition_expression_preview/condition_expression_preview.tsx";
import style from "./condition_attribute_card_ref_list_form.module.scss";

interface ConditionExpressionFieldProps {
	value?: ConditionExpression;
	onChange?: (value: ConditionExpression | undefined) => void;
	sceneProfile: GameSceneProfile;
}

/** 引用卡匹配条件的表单值编辑器。 */
const ConditionExpressionField = memo(function ConditionExpressionField({
	value,
	onChange,
	sceneProfile,
}: ConditionExpressionFieldProps) {
	const drawerRef = useRef<ConditionExpressionDrawerHandle>(null);

	const handleOpen = useCallback(() => {
		if (value) {
			drawerRef.current?.edit(value);
			return;
		}

		drawerRef.current?.create();
	}, [value]);

	const handleDelete = useCallback(() => {
		onChange?.(undefined);
	}, [onChange]);

	const handleSave = useCallback(
		(condition: ConditionExpression) => {
			onChange?.(condition);
			return true;
		},
		[onChange],
	);

	return (
		<div className={style.conditionField}>
			<span className={style.conditionLabel}>匹配条件</span>
			{value ? (
				<>
					<ConditionExpressionPreview />
					<Button type="text" onClick={handleOpen}>
						编辑
					</Button>
					<Button type="text" danger onClick={handleDelete}>
						删除
					</Button>
				</>
			) : (
				<Button type="text" onClick={handleOpen}>
					添加匹配条件
				</Button>
			)}

			<ConditionExpressionDrawer
				ref={drawerRef}
				sceneProfile={sceneProfile}
				targetDescription={REFERENCED_CARD_TARGET_DESCRIPTION}
				onSave={handleSave}
			/>
		</div>
	);
});

export default ConditionExpressionField;
