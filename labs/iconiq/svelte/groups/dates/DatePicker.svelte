<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { Input } from "@valar/svelte-ui/input";
	import { Popover, PopoverContent } from "@valar/svelte-ui/popover";
	import { untrack } from "svelte";
	import {
		formatDatePickerLabel,
		formatDayAriaLabel,
		getDateKey,
		startOfMonth,
		type CalendarSize,
		type DatePickerAlign,
		type DatePickerSide,
	} from "../../../groups/dates/calendar-core";
	import Calendar from "./Calendar.svelte";

	let {
		value = undefined,
		defaultValue = null,
		onChange,
		open: openProp = undefined,
		defaultOpen = false,
		onOpenChange,
		placeholder = "Select a date",
		disabled = false,
		clearable = false,
		closeOnSelect = true,
		locale = "en-US",
		name,
		id,
		ariaInvalid,
		side = "bottom",
		align = "start",
		size = "sm",
	}: {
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
		ariaInvalid?: boolean;
		side?: DatePickerSide;
		align?: DatePickerAlign;
		size?: CalendarSize;
	} = $props();

	const autoId = $props.id();
	const triggerId = $derived(id ?? `${autoId}-trigger`);
	const panelId = $derived(`${autoId}-panel`);

	let internalValue = $state<Date | null>(untrack(() => defaultValue));
	let internalOpen = $state(untrack(() => defaultOpen));

	const selected = $derived(value !== undefined ? value : internalValue);
	const isOpen = $derived(openProp !== undefined ? openProp : internalOpen);
	let viewMonth = $state<Date>(untrack(() => startOfMonth(value ?? defaultValue ?? new Date())));

	let shellEl: HTMLDivElement | null = $state(null);
	let triggerEl: HTMLInputElement | null = $state(null);

	function setOpenState(next: boolean) {
		if (disabled && next) return;
		if (next) viewMonth = startOfMonth(selected ?? new Date());
		if (openProp === undefined) internalOpen = next;
		onOpenChange?.(next);
	}

	function handleSelect(date: Date | null) {
		if (value === undefined) internalValue = date;
		if (date) viewMonth = startOfMonth(date);
		onChange?.(date);
		if (closeOnSelect && date) {
			setOpenState(false);
			triggerEl?.focus();
		}
	}

	function handleClear(e: MouseEvent) {
		e.stopPropagation();
		if (value === undefined) internalValue = null;
		onChange?.(null);
		setOpenState(false);
		triggerEl?.focus();
	}

	const formattedLabel = $derived(selected ? formatDatePickerLabel(selected, locale) : "");
	const ariaLabel = $derived(
		selected ? `Selected date, ${formatDayAriaLabel(selected, locale)}` : placeholder,
	);
</script>

<div class="dates-dp">
	{#if name}
		<input type="hidden" {name} value={selected ? getDateKey(selected) : ""} />
	{/if}
	<Popover open={isOpen} onOpenChange={(next) => setOpenState(next)}>
		<div
			bind:this={shellEl}
			class="dates-dp-shell"
			data-disabled={disabled || undefined}
			data-invalid={ariaInvalid || undefined}
		>
			<span class="dates-dp-icon">
				<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M8 2v4" />
					<path d="M16 2v4" />
					<rect width="18" height="18" x="3" y="4" rx="2" />
					<path d="M3 10h18" />
				</svg>
			</span>
			<Input
				bind:ref={triggerEl}
				id={triggerId}
				class="dates-dp-input"
				type="text"
				role="combobox"
				readonly
				{disabled}
				{placeholder}
				value={formattedLabel}
				aria-label={ariaLabel}
				aria-haspopup="dialog"
				aria-expanded={isOpen}
				aria-controls={isOpen ? panelId : undefined}
				aria-invalid={ariaInvalid || undefined}
				onclick={() => setOpenState(!isOpen)}
				onkeydown={(e: KeyboardEvent) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						setOpenState(!isOpen);
					}
				}}
			/>
			{#if clearable && selected && !disabled}
				<Button
					type="button"
					variant="ghost"
					size="icon-xs"
					class="dates-dp-clear"
					aria-label="Clear selected date"
					onclick={handleClear}
				>
					<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</Button>
			{/if}
		</div>

		<PopoverContent
			id={panelId}
			anchor={shellEl}
			{side}
			{align}
			sideOffset={6}
			class="dates-dp-panel"
			role="dialog"
			aria-modal="true"
			aria-labelledby={triggerId}
			data-open={isOpen}
		>
			<Calendar
				mode="single"
				{size}
				{locale}
				{selected}
				month={viewMonth}
				onMonthChange={(m) => (viewMonth = startOfMonth(m))}
				onSelect={handleSelect}
			/>
		</PopoverContent>
	</Popover>
</div>
