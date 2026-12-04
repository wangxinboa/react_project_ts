import { memo, useCallback } from "react";
import type { ChangeEvent } from "react";
import { Input } from "antd";
import type { InputProps } from "antd";

export interface CustomInputProps extends Omit<InputProps, "value" | "onChange"> {
	value?: string;
	onChange?: (value: string) => void;
	isTrim?: boolean;
}

/** antd Input 封装：可通过 isTrim 控制是否去除首尾空白。 */
const CustomInput = memo(function CustomInput({ value, onChange, isTrim = true, ...rest }: CustomInputProps) {
	const handleChange = useCallback(
		(event: ChangeEvent<HTMLInputElement>) => {
			const nextValue = event.target.value;
			onChange?.(isTrim ? nextValue.trim() : nextValue);
		},
		[isTrim, onChange],
	);

	return <Input {...rest} value={value} onChange={handleChange} />;
});

export default CustomInput;
