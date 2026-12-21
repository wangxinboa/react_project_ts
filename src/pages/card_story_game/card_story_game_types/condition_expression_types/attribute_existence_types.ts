/** 目标卡的属性存在性判断。 */
export interface AttributeExistenceFields {
	/** 目标卡是否拥有该属性；只判断存在，不判断数值 */
	hasAttribute?: number;
	/** 目标卡是否同时拥有这些属性 */
	hasAttributes?: number[];
	/** 目标卡是否至少拥有其中一个属性 */
	hasAnyAttribute?: number[];
}
