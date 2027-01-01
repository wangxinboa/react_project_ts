import { useMemo } from "react";

import type { EditorAttributeInfo } from "../use_editor_attribute_info.ts";
import type { AttributeDefinition } from "../../../card_story_game_types/index.ts";
import { GameScene } from "./game_scene.ts";

/** 公式 / 条件编辑器在某个业务场景下的配置。 */
export interface GameSceneProfile {
	/** 当前场景能编辑的属性条件 */
	attributes: AttributeDefinition[];
	/** 当前场景属性的 id 索引 */
	attributeRecordById: Record<AttributeDefinition["id"], AttributeDefinition>;
	/** 不需要选择 target 时，给编辑者的目标说明 */
	targetDescription?: string;
}

/** 取属性展示名；属性表里没有记录时回退为属性 id。 */
export function getAttributeLabel(sceneProfile: GameSceneProfile, attributeId: number): string {
	return sceneProfile.attributeRecordById[attributeId]?.label ?? `属性 #${attributeId}`;
}

/** 把多个属性 id 展示成用顿号分隔的属性名。 */
export function getAttributeLabels(sceneProfile: GameSceneProfile, attributeIds: number[]): string {
	const labels: string[] = [];
	for (let i = 0; i < attributeIds.length; i++) {
		labels.push(getAttributeLabel(sceneProfile, attributeIds[i]));
	}
	return labels.join("、");
}

/** 当前已实现的场景配置；后续补齐场景时逐步添加 key。 */
export type GameSceneProfileMap = Partial<Record<GameScene, GameSceneProfile>> & {
	[GameScene.DERIVED_ATTRIBUTE]: GameSceneProfile;
};

/** 生成公式 / 条件编辑器配置。当前只实现派生属性场景。 */
export function useGameSceneProfiles(attributeInfo: EditorAttributeInfo): GameSceneProfileMap {
	return useMemo(() => {
		const sceneAttributes = [
			...attributeInfo.baseNumberAttributes,
			...attributeInfo.derivedNumberAttributes,
			...attributeInfo.cardRefAttributes,
			...attributeInfo.cardRefListAttributes,
		];

		const attributeRecordById: Record<AttributeDefinition["id"], AttributeDefinition> = Object.create(null);
		for (let i = 0; i < sceneAttributes.length; i++) {
			const attribute = sceneAttributes[i];
			attributeRecordById[attribute.id] = attribute;
		}

		return {
			[GameScene.DERIVED_ATTRIBUTE]: {
				attributes: sceneAttributes,
				attributeRecordById,
				targetDescription: "当前派生属性的宿主卡",
			},
		};
	}, [attributeInfo]);
}
