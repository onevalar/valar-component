import { useMemo, useState, type ReactNode } from "react";
import {
	Select as ValarSelect,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@valar/react-ui/select";
import { groupByKey, type SelectOptionItem } from "../../../groups/fields/data";

export interface SelectProps {
	options: SelectOptionItem[];
	value?: string;
	defaultValue?: string;
	placeholder?: string;
	disabled?: boolean;
	onChange?: (value: string) => void;
}

export function Select({
	options,
	value: controlledValue,
	defaultValue = "",
	placeholder = "选择优先级或状态…",
	disabled = false,
	onChange,
}: SelectProps) {
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const value = controlledValue ?? uncontrolled;

	const groups = useMemo(() => groupByKey(options, (o) => o.group), [options]);
	const selected = useMemo(() => options.find((o) => o.value === value), [options, value]);

	return (
		<div className="vlf-stage">
			<div className="vlf-anchor">
				<ValarSelect
					value={value}
					disabled={disabled}
					onValueChange={(next) => {
						if (controlledValue === undefined) setUncontrolled(next);
						onChange?.(next);
					}}
				>
					<SelectTrigger className="w-full" aria-label="选择优先级或状态">
						<SelectValue placeholder={placeholder}>
							{selected ? (
								<span className="vlf-option-row">
									{selected.badge ? <span className="vlf-badge">{selected.badge}</span> : null}
									<span>{selected.label}</span>
								</span>
							) : undefined}
						</SelectValue>
					</SelectTrigger>
					<SelectContent>
						{groups.length === 0 ? (
							<div className="vlf-empty">暂无可选项</div>
						) : (
							groups.map((grp) => (
								<SelectGroup key={grp.group ?? "default"}>
									{grp.group ? <SelectLabel>{grp.group}</SelectLabel> : null}
									{grp.items.map((opt) => (
										<SelectItem key={opt.value} value={opt.value} label={opt.value}>
											{(() => (
												<span className="vlf-option-row">
													{opt.badge ? <span className="vlf-badge">{opt.badge}</span> : null}
													<span>{opt.label}</span>
												</span>
											)) as unknown as ReactNode}
										</SelectItem>
									))}
								</SelectGroup>
							))
						)}
					</SelectContent>
				</ValarSelect>
			</div>
		</div>
	);
}
