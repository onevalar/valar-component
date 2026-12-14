"use client";
import * as React from "react";
import { mountWheel, selected, wheelClass, rowClass, type WheelPickerProps } from "./wheel.ts";
export type { WheelPickerProps, WheelPickerOption } from "./wheel.ts";
export function WheelPicker({
	options,
	label,
	value,
	name,
	disabled = false,
	onValueCommit,
}: WheelPickerProps) {
	const id = React.useId();
	const node = React.useRef<HTMLDivElement>(null);
	const [local, setLocal] = React.useState<string>();
	const index = selected(options, value ?? local);
	const initial = React.useRef(options[index]?.value).current;
	React.useLayoutEffect(
		() =>
			mountWheel(node.current!, index, selected(options, initial), disabled, (i) => {
				if (value === undefined) setLocal(options[i].value);
				onValueCommit?.(options[i].value);
			}),
		[index, initial, disabled, options, onValueCommit, value]
	);
	return (
		<>
			<div
				ref={node}
				role="listbox"
				aria-label={label}
				aria-disabled={disabled || index < 0}
				aria-activedescendant={index < 0 ? undefined : `${id}-${index}`}
				tabIndex={disabled || index < 0 ? -1 : 0}
				className={wheelClass}
			>
				{options.map((option, i) => (
					<div
						key={option.value}
						id={`${id}-${i}`}
						role="option"
						aria-disabled={!!option.disabled}
						aria-selected={i === index}
						className={rowClass}
					>
						{option.label}
					</div>
				))}
			</div>
			{name && (
				<input
					type="hidden"
					name={name}
					disabled={disabled || index < 0}
					value={options[index]?.value ?? ""}
				/>
			)}
		</>
	);
}
