import type { BaseNumberCheck } from "../../../../../../../card_story_game_types/index.ts";

/** 校验比较条件是否满足必填要求；required=false 时允许空数组。 */
export function validateComparisons(value: BaseNumberCheck[] | undefined, required: boolean): Promise<void> {
	if (!required || value?.length) {
		return Promise.resolve();
	}
	return Promise.reject(new Error("请添加比较条件"));
}
