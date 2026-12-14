import { useId, useRef, useState } from "react";
import { Button } from "@valar/react-ui/button";
import { Input } from "@valar/react-ui/input";
import { Popover, PopoverAnchor, PopoverContent } from "@valar/react-ui/popover";
import {
	formatDatePickerLabel,
	formatDayAriaLabel,
	getDateKey,
	startOfMonth,
	type CalendarSize,
	type DatePickerAlign,
	type DatePickerSide,
} from "../../../groups/dates/calendar-core";
import { Calendar } from "./Calendar";

export interface DatePickerProps {
	value?: Date | null;
	defaultValue?: Date | null;
	onChange?: (date: Date | null) => void;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	placeholder?: string;
	disabled?: boolean;
	clearable?: boolean;
	closeOnSelect?: boolean;
	locale?: string;
	name?: string;
	id?: string;
	"aria-invalid"?: boolean;
	side?: DatePickerSide;
	align?: DatePickerAlign;
	size?: CalendarSize;
}

export function DatePicker({
	value,
	defaultValue = null,
	onChange,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	placeholder = "Select a date",
	disabled = false,
	clearable = false,
	closeOnSelect = true,
	locale = "en-US",
	name,
	id,
	"aria-invalid": ariaInvalid,
	side = "bottom",
	align = "start",
	size = "sm",
}: DatePickerProps) {
	const autoId = useId();
	const triggerId = id ?? `${autoId}-trigger`;
	const panelId = `${autoId}-panel`;

	const [internalValue, setInternalValue] = useState<Date | null>(defaultValue);
	const [internalOpen, setInternalOpen] = useState(defaultOpen);
	const selected = value !== undefined ? value : internalValue;
	const isOpen = openProp !== undefined ? openProp : internalOpen;
	const [viewMonth, setViewMonth] = useState<Date>(() =>
		startOfMonth(value ?? defaultValue ?? new Date()),
	);

	const triggerRef = useRef<HTMLInputElement>(null);

	const setOpenState = (next: boolean) => {
		if (disabled && next) return;
		if (next) setViewMonth(startOfMonth(selected ?? new Date()));
		if (openProp === undefined) setInternalOpen(next);
		onOpenChange?.(next);
	};

	const handleSelect = (date: Date | null) => {
		if (value === undefined) setInternalValue(date);
		if (date) setViewMonth(startOfMonth(date));
		onChange?.(date);
		if (closeOnSelect && date) {
			setOpenState(false);
			triggerRef.current?.focus();
		}
	};

	const handleClear = (e: React.MouseEvent) => {
		e.stopPropagation();
		if (value === undefined) setInternalValue(null);
		onChange?.(null);
		setOpenState(false);
		triggerRef.current?.focus();
	};

	const formattedLabel = selected ? formatDatePickerLabel(selected, locale) : "";
	const ariaLabel = selected
		? `Selected date, ${formatDayAriaLabel(selected, locale)}`
		: placeholder;

	return (
		<div className="dates-dp">
			{name ? <input type="hidden" name={name} value={selected ? getDateKey(selected) : ""} /> : null}
			<Popover open={isOpen} onOpenChange={(next) => setOpenState(next)}>
				<PopoverAnchor
					className="dates-dp-shell"
					data-disabled={disabled || undefined}
					data-invalid={ariaInvalid || undefined}
				>
					<span className="dates-dp-icon">
						<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="M8 2v4" />
							<path d="M16 2v4" />
							<rect width="18" height="18" x="3" y="4" rx="2" />
							<path d="M3 10h18" />
						</svg>
					</span>
					<Input
						ref={triggerRef}
						id={triggerId}
						className="dates-dp-input"
						type="text"
						role="combobox"
						readOnly
						disabled={disabled}
						placeholder={placeholder}
						value={formattedLabel}
						aria-label={ariaLabel}
						aria-haspopup="dialog"
						aria-expanded={isOpen}
						aria-controls={isOpen ? panelId : undefined}
						aria-invalid={ariaInvalid || undefined}
						onClick={() => setOpenState(!isOpen)}
						onKeyDown={(e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								setOpenState(!isOpen);
							}
						}}
					/>
					{clearable && selected && !disabled ? (
						<Button
							type="button"
							variant="ghost"
							size="icon-xs"
							className="dates-dp-clear"
							aria-label="Clear selected date"
							onClick={handleClear}
						>
							<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<path d="M18 6 6 18" />
								<path d="m6 6 12 12" />
							</svg>
						</Button>
					) : null}
				</PopoverAnchor>

				<PopoverContent
					id={panelId}
					side={side}
					align={align}
					sideOffset={6}
					className="dates-dp-panel"
					role="dialog"
					aria-modal="true"
					aria-labelledby={triggerId}
					data-open={isOpen}
				>
					<Calendar
						mode="single"
						size={size}
						locale={locale}
						selected={selected}
						month={viewMonth}
						onMonthChange={(m) => setViewMonth(startOfMonth(m))}
						onSelect={handleSelect}
					/>
				</PopoverContent>
			</Popover>
		</div>
	);
}
