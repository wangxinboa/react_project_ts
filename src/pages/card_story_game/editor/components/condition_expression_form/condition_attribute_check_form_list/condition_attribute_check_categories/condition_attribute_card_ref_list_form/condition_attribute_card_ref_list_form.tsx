import { memo } from "react";
import { Form } from "antd";

import type { GameSceneProfile } from "../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionNumberComparisonsFormList from "../../../condition_number_comparisons_form_list/condition_number_comparisons_form_list.tsx";
import ConditionAttributeCardRefListMatchConditionField from "./condition_attribute_card_ref_list_match_condition_field.tsx";
import style from "./condition_attribute_card_ref_list_form.module.scss";

interface ConditionAttributeCardRefListFormProps {
	index: number;
	sceneProfile: GameSceneProfile;
}

/** 卡牌引用列表的匹配条件与匹配数量判断。 */
const ConditionAttributeCardRefListForm = memo(function ConditionAttributeCardRefListForm({
	index,
	sceneProfile,
}: ConditionAttributeCardRefListFormProps) {
	return (
		<div className={style.refListsMatch}>
			<Form.Item className={style.conditionItem} name={[index, "refListsMatch", "condition"]}>
				<ConditionAttributeCardRefListMatchConditionField sceneProfile={sceneProfile} />
			</Form.Item>

			<div className={style.quantityField}>
				<span className={style.quantityLabel}>匹配数量</span>
				{/* 匹配数量可选；为空表示不限制匹配数量 */}
				<ConditionNumberComparisonsFormList
					name={[index, "refListsMatch", "comparisons"]}
					sceneProfile={sceneProfile}
					required={false}
				/>
			</div>
		</div>
	);
});

export default ConditionAttributeCardRefListForm;
