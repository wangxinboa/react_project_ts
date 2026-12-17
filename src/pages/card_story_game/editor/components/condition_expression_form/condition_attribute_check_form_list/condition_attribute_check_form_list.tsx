import { memo, useCallback } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Button, Form } from "antd";

import type { AttributeCheck } from "../../../../card_story_game_types/index.ts";
import type { GameSceneProfile } from "../../../hooks/use_game_scene_profiles/use_game_scene_profiles.ts";
import ConditionAttributeCheckFormListItem from "./condition_attribute_check_form_list_item.tsx";
import style from "./condition_attribute_check_form_list.module.scss";

interface ConditionAttributeCheckFormListProps {
	sceneProfile: GameSceneProfile;
}

interface AddAttributeButtonProps {
	disabled: boolean;
	onAdd: (value: AttributeCheck) => void;
}

const AddAttributeButton = memo(function AddAttributeButton({ disabled, onAdd }: AddAttributeButtonProps) {
	const handleClick = useCallback(() => {
		onAdd({} as AttributeCheck);
	}, [onAdd]);

	return (
		<Button
			className={style.addAttributeButton}
			type="text"
			icon={<PlusOutlined />}
			disabled={disabled}
			onClick={handleClick}
		>
			添加属性条件
		</Button>
	);
});

/** 条件的属性检查列表：Form.List 和增删逻辑。 */
const ConditionAttributeCheckFormList = memo(function ConditionAttributeCheckFormList({
	sceneProfile,
}: ConditionAttributeCheckFormListProps) {
	return (
		<div className={style.attributeSection}>
			<Form.List name="attributes">
				{(fields, { add, remove }) => (
					<>
						<div className={style.attributeLabels}>
							<span>属性</span>
							<span>属性判断</span>
							<span />
						</div>

						{fields.map((field) => (
							<ConditionAttributeCheckFormListItem
								key={field.key}
								index={field.name}
								sceneProfile={sceneProfile}
								onRemove={() => remove(field.name)}
							/>
						))}

						<AddAttributeButton disabled={sceneProfile.attributes.length === 0} onAdd={add} />
					</>
				)}
			</Form.List>
		</div>
	);
});

export default ConditionAttributeCheckFormList;
