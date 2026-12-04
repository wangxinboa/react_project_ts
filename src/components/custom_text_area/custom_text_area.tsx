import { memo, useCallback } from "react";
import type { ChangeEvent, ComponentProps } from "react";
import { Input } from "antd";

type AntTextAreaProps = ComponentProps<typeof Input.TextArea>;

export type CustomTextAreaProps = Omit<AntTextAreaProps, "value" | "onChange"> & {
	value?: string;
	onChange?: (value: string) => void;
	isTrim?: boolean;
};

/** antd TextArea 封装：可通过 isTrim 控制是否去除首尾空白。 */
const CustomTextArea = memo(function CustomTextArea({ value, onChange, isTrim = true, ...rest }: CustomTextAreaProps) {
	const handleChange = useCallback(
		(event: ChangeEvent<HTMLTextAreaElement>) => {
			const nextValue = event.target.value;
			onChange?.(isTrim ? nextValue.trim() : nextValue);
		},
		[isTrim, onChange],
	);

	return <Input.TextArea {...rest} value={value} onChange={handleChange} />;
});

export default CustomTextArea;
