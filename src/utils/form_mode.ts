export const FormMode = {
	CREATE: "create",
	EDIT: "edit",
	COPY: "copy",
} as const;

export type FormMode = (typeof FormMode)[keyof typeof FormMode];

export function isFormMode(value: string | null): value is FormMode {
	return value === FormMode.CREATE || value === FormMode.EDIT || value === FormMode.COPY;
}
