/** 公式 / 条件所在的游戏场景。 */
export const GameScene = {
	/** 派生属性：默认指向宿主卡，条件属性不含关系属性。 */
	DERIVED_ATTRIBUTE: "derivedAttribute",
	/** 自动动作：默认指向动作宿主卡，条件属性不含关系属性。 */
	AUTO_ACTION: "autoAction",
	/** 主动触发动作：target 由 JSON 指定，条件属性包含全部类型。 */
	ACTIVE_ACTION: "activeAction",
	/** 标签 auto：target 可为 sourceTag 或 host，条件属性不含关系属性。 */
	TAG_AUTO: "tagAuto",
	/** 卡牌属性变化监听：默认指向当前变化卡，额外允许 attributeChanges。 */
	CARD_REACTION: "cardReaction",
	/** NPC 决策间隔：默认指向当前 NPC 卡，条件属性不含关系属性。 */
	NPC_DECISION: "npcDecision",
	/** 卡牌初始化：仅基础数值和派生数值，没有条件。 */
	CARD_INIT: "cardInit",
	/** 派生标签：默认指向标签宿主卡，条件属性不含关系属性。 */
	DERIVED_TAG: "derivedTag",
} as const;

export type GameScene = (typeof GameScene)[keyof typeof GameScene];
