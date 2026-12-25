import { memo } from "react";
import { Form } from "antd";
import type { FormInstance } from "antd";

import type { Condition } from "../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import CustomTextArea from "../../../../../components/custom_text_area/custom_text_area.tsx";
import ConditionAttributeCheckFormList from "./condition_attribute_check_form_list/condition_attribute_check_form_list.tsx";
import ConditionAttributeExistenceForm from "./condition_attribute_existence_form/condition_attribute_existence_form.tsx";
import ConditionCardTypeForm from "./condition_card_type_form/condition_card_type_form.tsx";
import ConditionNumberComparisonsFormList from "./condition_number_comparisons_form_list/condition_number_comparisons_form_list.tsx";
import style from "./condition_expression_form.module.scss";

interface ConditionExpressionFormProps {
	form: FormInstance<Condition>;
	sceneProfile: GameSceneProfile;
	targetDescription?: string;
}

/** 叶子条件表单；编辑描述、世界时间、卡牌类型、属性存在性和属性条件。 */
const ConditionExpressionForm = memo(function ConditionExpressionForm({
	form,
	sceneProfile,
	targetDescription,
}: ConditionExpressionFormProps) {
	return (
		<Form<Condition>
			form={form}
			layout="horizontal"
			labelAlign="left"
			labelCol={{ flex: "72px" }}
			wrapperCol={{ flex: 1 }}
			colon={false}
			className={style.conditionForm}
		>
			<Form.Item name="desc" label="描述">
				<CustomTextArea rows={3} placeholder="给编辑者看的条件说明" />
			</Form.Item>

			{targetDescription || sceneProfile.targetDescription ? (
				<Form.Item label="目标">
					<span className={style.targetPlaceholder}>{targetDescription ?? sceneProfile.targetDescription}</span>
				</Form.Item>
			) : null}

			<Form.Item label="世界时间">
				<ConditionNumberComparisonsFormList name={["worldTime"]} sceneProfile={sceneProfile} required={false} />
			</Form.Item>

			<Form.Item label="卡牌类型">
				<ConditionCardTypeForm />
			</Form.Item>

			<Form.Item label="属性存在性">
				<ConditionAttributeExistenceForm sceneProfile={sceneProfile} />
			</Form.Item>

			<Form.Item label="属性条件">
				<ConditionAttributeCheckFormList sceneProfile={sceneProfile} />
			</Form.Item>
		</Form>
	);
});

export default ConditionExpressionForm;
