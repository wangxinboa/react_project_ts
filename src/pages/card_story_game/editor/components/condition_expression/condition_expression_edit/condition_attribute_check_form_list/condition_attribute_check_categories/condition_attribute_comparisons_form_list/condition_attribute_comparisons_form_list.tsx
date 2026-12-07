import { memo } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, Form, Select } from "antd";

import type { BaseNumberCheck } from "../../../../../../../card_story_game_types/index.ts";
import FormulaExpression from "../../../../../formula_expression/formula_expression.tsx";
import type { GameSceneProfile } from "../../../../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import { NumberComparatorOptions } from "../../../../condition_expression_meta.ts";
import AddComparisonButton from "./add_comparison_button.tsx";
import { validateComparisons } from "./validate_comparisons.ts";
import style from "./condition_attribute_comparisons_form_list.module.scss";

interface ConditionAttributeComparisonsFormListProps {
	namePrefix: (string | number)[];
	sceneProfile: GameSceneProfile;
	/**
	 * 是否要求至少存在一条比较。
	 * 基础/派生数值属性必须至少一条；引用列表的匹配数量允许为空。
	 */
	required?: boolean;
}

const ConditionAttributeComparisonsFormList = memo(function ConditionAttributeComparisonsFormList({
	namePrefix,
	sceneProfile,
	required = true,
}: ConditionAttributeComparisonsFormListProps) {
	return (
		<Form.List
			name={[...namePrefix, "comparisons"]}
			rules={[
				{
					validator: (_, value: BaseNumberCheck[] | undefined) => validateComparisons(value, required),
				},
			]}
		>
			{(fields, { add, remove }, { errors }) => (
				<>
					{fields.map((field) => (
						<div className={style.comparisonRow} key={field.key}>
							<Form.Item
								className={style.comparatorFormItem}
								name={[field.name, "comparator"]}
								rules={[{ required: true, message: "请选择比较符" }]}
							>
								<Select className={style.comparatorSelect} options={[...NumberComparatorOptions]} allowClear />
							</Form.Item>
							<Form.Item
								className={style.valueFormItem}
								name={[field.name, "value"]}
								rules={[{ required: true, message: "请选择数值" }]}
							>
								<FormulaExpression sceneProfile={sceneProfile} />
							</Form.Item>
							{fields.length > 1 ? (
								<Button
									type="text"
									danger
									icon={<DeleteOutlined />}
									onClick={() => remove(field.name)}
									title="删除比较条件"
									aria-label="删除比较条件"
								/>
							) : null}
						</div>
					))}

					<div className={style.addComparisonFooter}>
						<AddComparisonButton onAdd={add} />
						{errors.length > 0 ? (
							<div className={style.comparisonErrors}>
								{errors.map((error, errorIndex) => (
									<div key={errorIndex}>{error}</div>
								))}
							</div>
						) : null}
					</div>
				</>
			)}
		</Form.List>
	);
});

export default ConditionAttributeComparisonsFormList;
