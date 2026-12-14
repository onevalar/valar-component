import { useEffect, useId, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { Input as ValarInput } from "@valar/react-ui/input";
import { Label as ValarLabel } from "@valar/react-ui/label";
import {
	filterAutocompleteOptions,
	groupByKey,
	type AutocompleteOption,
} from "../../../groups/fields/data";
import { isComposing } from "../../../keyboard";

export interface AutocompleteProps {
	options: AutocompleteOption[];
	value?: string;
	defaultValue?: string;
	label?: string;
	placeholder?: string;
	emptyMessage?: string;
	disabled?: boolean;
	showClear?: boolean;
	showTrigger?: boolean;
	onValueChange?: (value: string) => void;
	onSelect?: (option: AutocompleteOption) => void;
}

export function Autocomplete({
	options,
	value: controlledValue,
	defaultValue = "",
	label = "快速搜索",
	placeholder = "输入页面或 Token 名称…",
	emptyMessage = "没有匹配项",
	disabled = false,
	showClear = true,
	showTrigger = true,
	onValueChange,
	onSelect,
}: AutocompleteProps) {
	const id = useId();
	const listId = `${id}-list`;
	const rootRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const value = controlledValue ?? uncontrolled;
	const [open, setOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);
	const suppressFocusOpenRef = useRef(false);

	const filtered = useMemo(() => filterAutocompleteOptions(options, value), [options, value]);
	const groups = useMemo(() => groupByKey(filtered, (o) => o.group), [filtered]);
	const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

	useEffect(() => {
		setActiveIndex((prev) => (flat.length ? Math.min(prev, flat.length - 1) : 0));
	}, [flat.length]);

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (e: PointerEvent) => {
			if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	function updateValue(next: string) {
		if (controlledValue === undefined) setUncontrolled(next);
		onValueChange?.(next);
	}

	function handleBlur(e: FocusEvent<HTMLDivElement>) {
		const next = e.relatedTarget as Node | null;
		if (!next || !rootRef.current?.contains(next)) setOpen(false);
	}

	function pick(option: AutocompleteOption) {
		updateValue(option.label);
		onSelect?.(option);
		setOpen(false);
		suppressFocusOpenRef.current = true;
		inputRef.current?.focus();
		suppressFocusOpenRef.current = false;
	}

	function scrollActive(idx: number) {
		document.getElementById(`${listId}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
	}

	function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
		if (disabled || isComposing(e.nativeEvent)) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			if (!open) {
				setOpen(true);
				setActiveIndex(0);
			} else if (flat.length) {
				const next = (activeIndex + 1) % flat.length;
				setActiveIndex(next);
				scrollActive(next);
			}
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (!open) {
				setOpen(true);
				setActiveIndex(Math.max(0, flat.length - 1));
			} else if (flat.length) {
				const next = (activeIndex - 1 + flat.length) % flat.length;
				setActiveIndex(next);
				scrollActive(next);
			}
		} else if (e.key === "Home" && open && flat.length) {
			e.preventDefault();
			setActiveIndex(0);
			scrollActive(0);
		} else if (e.key === "End" && open && flat.length) {
			e.preventDefault();
			const last = flat.length - 1;
			setActiveIndex(last);
			scrollActive(last);
		} else if (e.key === "Enter" && open && flat[activeIndex]) {
			e.preventDefault();
			pick(flat[activeIndex]);
		} else if (e.key === "Escape" && open) {
			e.preventDefault();
			setOpen(false);
		}
	}

	const activeOption = open && flat[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined;

	return (
		<div className="vlf-stage" ref={rootRef} onBlur={handleBlur}>
			{label ? (
				<ValarLabel className="vlf-label" htmlFor={id}>
					{label}
				</ValarLabel>
			) : null}
			<div className="vlf-anchor">
				<div className="vlf-shell" data-disabled={disabled ? "true" : undefined}>
					<div className="vlf-input-wrap">
						<ValarInput
							ref={inputRef}
							id={id}
							type="text"
							role="combobox"
							aria-autocomplete="list"
							aria-haspopup="listbox"
							aria-expanded={open}
							aria-controls={listId}
							aria-activedescendant={activeOption}
							className="vlf-input"
							placeholder={placeholder}
							disabled={disabled}
							value={value}
							onFocus={() => !disabled && !suppressFocusOpenRef.current && setOpen(true)}
							onChange={(e) => {
								updateValue(e.target.value);
								setOpen(true);
								setActiveIndex(0);
							}}
							onKeyDown={onKeyDown}
						/>
					</div>
					{showClear && value && !disabled ? (
						<button
							type="button"
							className="vlf-icon-btn"
							aria-label="清空输入"
							onMouseDown={(e) => e.preventDefault()}
							onClick={() => {
								updateValue("");
								setOpen(true);
								inputRef.current?.focus();
							}}
						>
							×
						</button>
					) : null}
					{showTrigger ? (
						<button
							type="button"
							className="vlf-icon-btn"
							aria-label={open ? "收起建议" : "展开建议"}
							tabIndex={-1}
							disabled={disabled}
							onMouseDown={(e) => e.preventDefault()}
							onClick={() => {
								const next = !open;
								setOpen(next);
								if (next) inputRef.current?.focus();
							}}
						>
							<span className="vlf-chevron" data-open={open ? "true" : "false"}>
								▾
							</span>
						</button>
					) : null}
				</div>

				{open ? (
					<div className="vlf-popup">
						<div className="vlf-list" id={listId} role="listbox" aria-label={label} tabIndex={-1}>
							{flat.length === 0 ? (
								<div className="vlf-empty">{emptyMessage}</div>
							) : (
								groups.map((grp) => (
									<div key={grp.group ?? "default"} role="group" aria-label={grp.group}>
										{grp.group ? <div className="vlf-group-label">{grp.group}</div> : null}
										{grp.items.map((item) => {
											const idx = flat.indexOf(item);
											const isActive = idx === activeIndex;
											return (
												<div
													key={item.value}
													id={`${listId}-opt-${idx}`}
													role="option"
													aria-selected={isActive}
													className="vlf-option"
													data-active={isActive ? "true" : undefined}
													onMouseEnter={() => setActiveIndex(idx)}
													onMouseDown={(e) => {
														e.preventDefault();
														pick(item);
													}}
												>
													<div className="vlf-option-main">
														<span>{item.label}</span>
														{item.hint ? (
															<span className="vlf-option-desc">{item.hint}</span>
														) : null}
													</div>
												</div>
											);
										})}
									</div>
								))
							)}
						</div>
						<div className="vlf-status" aria-live="polite">
							<span>{flat.length ? `匹配 ${flat.length} 项` : "0 项匹配"}</span>
							<span>Enter 选定</span>
						</div>
					</div>
				) : null}
			</div>
		</div>
	);
}
