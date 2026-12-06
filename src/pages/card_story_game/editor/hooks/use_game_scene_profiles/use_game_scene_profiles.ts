import { useMemo } from "react";

import type { AttributeSelectOption, EditorAttributeInfo } from "../use_editor_attribute_info.ts";
import { GameScene } from "./game_scene.ts";

/** 公式 / 条件编辑器在某个业务场景下的配置。 */
export interface GameSceneProfile {
	/** 当前场景能编辑的属性条件 */
	attributeOptions: AttributeSelectOption[];
	/** 当前场景属性条件的 id 索引 */
	attributeById: Record<number, AttributeSelectOption>;
	/** 不需要选择 target 时，给编辑者的目标说明 */
	targetDescription?: string;
}

/** 当前已实现的场景配置；后续补齐场景时逐步添加 key。 */
export type GameSceneProfileMap = Partial<Record<GameScene, GameSceneProfile>> & {
	[GameScene.DERIVED_ATTRIBUTE]: GameSceneProfile;
};

/** 生成公式 / 条件编辑器配置。当前只实现派生属性场景。 */
export function useGameSceneProfiles(attributeInfo: EditorAttributeInfo): GameSceneProfileMap {
	return useMemo(() => {
		const conditionAttributeOptions = [
			...attributeInfo.baseNumberOptions,
			...attributeInfo.derivedNumberOptions,
			...attributeInfo.cardRefOptions,
			...attributeInfo.cardRefListOptions,
		];

		const attributeById: Record<number, AttributeSelectOption> = {};
		for (let i = 0; i < conditionAttributeOptions.length; i++) {
			const option = conditionAttributeOptions[i];
			attributeById[option.value] = option;
		}

		return {
			[GameScene.DERIVED_ATTRIBUTE]: {
				attributeOptions: conditionAttributeOptions,
				attributeById,
				targetDescription: "当前派生属性的宿主卡",
			},
		};
	}, [attributeInfo]);
}
