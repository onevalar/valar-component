import { useEffect, useId, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { Input as ValarInput } from "@valar/react-ui/input";
import { isComposing } from "../../../keyboard";
import { matchesFuzzyQuery, type ComboboxOptionItem } from "../../../groups/fields/data";

export interface ComboboxProps {
	options: ComboboxOptionItem[];
	value?: string;
	defaultValue?: string;
	placeholder?: string;
	emptyMessage?: string;
	disabled?: boolean;
	clearable?: boolean;
	openOnFocus?: boolean;
	onChange?: (value: string) => void;
}

export function Combobox({
	options,
	value: controlledValue,
	defaultValue = "",
	placeholder = "选择或搜索技术栈…",
	emptyMessage = "没有匹配的框架",
	disabled = false,
	clearable = true,
	openOnFocus = true,
	onChange,
}: ComboboxProps) {
	const id = useId();
	const listId = `${id}-list`;
	const rootRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const value = controlledValue ?? uncontrolled;
	const selected = useMemo(() => options.find((o) => o.value === value), [options, value]);

	const [open, setOpen] = useState(false);
	const [editing, setEditing] = useState(false);
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);

	const filtered = useMemo(() => {
		const q = editing ? query : "";
		return options.filter((o) => matchesFuzzyQuery(q, o.label, o.value, o.description));
	}, [options, editing, query]);

	useEffect(() => {
		setActiveIndex((prev) => (filtered.length ? Math.min(prev, filtered.length - 1) : 0));
	}, [filtered.length]);

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (e: PointerEvent) => {
			if (!rootRef.current?.contains(e.target as Node)) {
				setOpen(false);
				setEditing(false);
				setQuery("");
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	function commit(next: string) {
		if (controlledValue === undefined) setUncontrolled(next);
		onChange?.(next);
	}

	function selectOption(option: ComboboxOptionItem) {
		commit(option.value);
		setOpen(false);
		setEditing(false);
		setQuery("");
		inputRef.current?.focus();
	}

	function scrollActive(idx: number) {
		document.getElementById(`${listId}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
	}

	function handleBlur(e: FocusEvent<HTMLDivElement>) {
		const next = e.relatedTarget as Node | null;
		if (!next || !rootRef.current?.contains(next)) {
			setOpen(false);
			setEditing(false);
			setQuery("");
		}
	}

	function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
		if (disabled || isComposing(e.nativeEvent)) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			if (!open) {
				setOpen(true);
				setActiveIndex(0);
			} else if (filtered.length) {
				const next = (activeIndex + 1) % filtered.length;
				setActiveIndex(next);
				scrollActive(next);
			}
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (!open) {
				setOpen(true);
				setActiveIndex(Math.max(0, filtered.length - 1));
			} else if (filtered.length) {
				const next = (activeIndex - 1 + filtered.length) % filtered.length;
				setActiveIndex(next);
				scrollActive(next);
			}
		} else if (e.key === "Home" && open && filtered.length) {
			e.preventDefault();
			setActiveIndex(0);
			scrollActive(0);
		} else if (e.key === "End" && open && filtered.length) {
			e.preventDefault();
			const last = filtered.length - 1;
			setActiveIndex(last);
			scrollActive(last);
		} else if (e.key === "Enter" && open && filtered[activeIndex]) {
			e.preventDefault();
			selectOption(filtered[activeIndex]);
		} else if ((e.key === "Escape" || e.key === "Tab") && open) {
			if (e.key === "Escape") e.preventDefault();
			setOpen(false);
			setEditing(false);
			setQuery("");
		}
	}

	const displayValue = editing ? query : (selected?.label ?? "");

	return (
		<div className="vlf-stage" ref={rootRef} onBlur={handleBlur}>
			<div className="vlf-anchor">
				<div className="vlf-shell" data-disabled={disabled ? "true" : undefined}>
					<div className="vlf-input-wrap">
						<ValarInput
							ref={inputRef}
							id={id}
							type="text"
							role="combobox"
							aria-label="技术栈组合框"
							aria-autocomplete="list"
							aria-haspopup="listbox"
							aria-expanded={open}
							aria-controls={listId}
							aria-activedescendant={
								open && filtered[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined
							}
							className="vlf-input"
							placeholder={placeholder}
							disabled={disabled}
							value={displayValue}
							onFocus={() => {
								if (!disabled && openOnFocus) setOpen(true);
							}}
							onChange={(e) => {
								setEditing(true);
								setQuery(e.target.value);
								setOpen(true);
								setActiveIndex(0);
							}}
							onKeyDown={onKeyDown}
						/>
					</div>
					{clearable && value && !disabled ? (
						<button
							type="button"
							className="vlf-icon-btn"
							aria-label="清除选择"
							onMouseDown={(e) => e.preventDefault()}
							onClick={() => {
								commit("");
								setQuery("");
								setEditing(false);
								inputRef.current?.focus();
							}}
						>
							×
						</button>
					) : null}
					<button
						type="button"
						className="vlf-icon-btn"
						aria-label={open ? "关闭下拉" : "展开下拉"}
						tabIndex={-1}
						disabled={disabled}
						onMouseDown={(e) => e.preventDefault()}
						onClick={() => {
							setOpen((o) => !o);
							inputRef.current?.focus();
						}}
					>
						<span className="vlf-chevron" data-open={open ? "true" : "false"}>
							▾
						</span>
					</button>
				</div>

				{open ? (
					<div className="vlf-popup">
						<div className="vlf-list" id={listId} role="listbox" aria-label="技术栈列表">
							{filtered.length === 0 ? (
								<div className="vlf-empty">{emptyMessage}</div>
							) : (
								filtered.map((opt, idx) => {
									const isSelected = opt.value === value;
									const isActive = idx === activeIndex;
									return (
										<div
											key={opt.value}
											id={`${listId}-opt-${idx}`}
											role="option"
											aria-selected={isSelected}
											className="vlf-option"
											data-active={isActive ? "true" : undefined}
											onMouseEnter={() => setActiveIndex(idx)}
											onMouseDown={(e) => {
												e.preventDefault();
												selectOption(opt);
											}}
										>
											<div className="vlf-option-main">
												<span>{opt.label}</span>
												{opt.description ? (
													<span className="vlf-option-desc">{opt.description}</span>
												) : null}
											</div>
											{isSelected ? <span className="vlf-check">✓</span> : null}
										</div>
									);
								})
							)}
						</div>
					</div>
				) : null}
			</div>
		</div>
	);
}
