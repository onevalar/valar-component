<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Input } from "@valar/vue-ui/input";
import { Popover, PopoverAnchor, PopoverContent } from "@valar/vue-ui/popover";
import { computed, ref, useId } from "vue";
import {
	formatDatePickerLabel,
	formatDayAriaLabel,
	getDateKey,
	startOfMonth,
	type CalendarSize,
	type DatePickerAlign,
	type DatePickerSide,
} from "../../../groups/dates/calendar-core";
import Calendar from "./Calendar.vue";

const props = withDefaults(
	defineProps<{
		value?: Date | null;
		defaultValue?: Date | null;
		open?: boolean;
		defaultOpen?: boolean;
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
	}>(),
	{
		value: undefined,
		defaultValue: null,
		open: undefined,
		defaultOpen: false,
		placeholder: "Select a date",
		disabled: false,
		clearable: false,
		closeOnSelect: true,
		locale: "en-US",
		name: undefined,
		id: undefined,
		ariaInvalid: undefined,
		side: "bottom",
		align: "start",
		size: "sm",
	},
);

const emit = defineEmits<{
	change: [date: Date | null];
	openChange: [open: boolean];
}>();

const autoId = useId();
const triggerId = computed(() => props.id ?? `${autoId}-trigger`);
const panelId = computed(() => `${autoId}-panel`);

const internalValue = ref<Date | null>(props.defaultValue);
const internalOpen = ref<boolean>(props.defaultOpen);
const selected = computed(() => (props.value !== undefined ? props.value : internalValue.value));
const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value));
const viewMonth = ref<Date>(startOfMonth(props.value ?? props.defaultValue ?? new Date()));

const rootEl = ref<HTMLDivElement | null>(null);

function focusTrigger() {
	rootEl.value?.querySelector<HTMLInputElement>(`#${CSS.escape(triggerId.value)}`)?.focus();
}

function setOpenState(next: boolean) {
	if (props.disabled && next) return;
	if (next) viewMonth.value = startOfMonth(selected.value ?? new Date());
	if (props.open === undefined) internalOpen.value = next;
	emit("openChange", next);
}

function handleSelect(date: Date | null) {
	if (props.value === undefined) internalValue.value = date;
	if (date) viewMonth.value = startOfMonth(date);
	emit("change", date);
	if (props.closeOnSelect && date) {
		setOpenState(false);
		focusTrigger();
	}
}

function handleClear(e: MouseEvent) {
	e.stopPropagation();
	if (props.value === undefined) internalValue.value = null;
	emit("change", null);
	setOpenState(false);
	focusTrigger();
}

const formattedLabel = computed(() =>
	selected.value ? formatDatePickerLabel(selected.value, props.locale) : "",
);
const ariaLabel = computed(() =>
	selected.value
		? `Selected date, ${formatDayAriaLabel(selected.value, props.locale)}`
		: props.placeholder,
);
</script>

<template>
	<div ref="rootEl" class="dates-dp">
		<input v-if="name" type="hidden" :name="name" :value="selected ? getDateKey(selected) : ''" />
		<Popover :open="isOpen" @update:open="(next) => setOpenState(next)">
			<PopoverAnchor
				class="dates-dp-shell"
				:data-disabled="disabled || undefined"
				:data-invalid="ariaInvalid || undefined"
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
					:id="triggerId"
					class="dates-dp-input"
					type="text"
					role="combobox"
					readonly
					:disabled="disabled"
					:placeholder="placeholder"
					:model-value="formattedLabel"
					:aria-label="ariaLabel"
					aria-haspopup="dialog"
					:aria-expanded="isOpen"
					:aria-controls="isOpen ? panelId : undefined"
					:aria-invalid="ariaInvalid || undefined"
					@click="setOpenState(!isOpen)"
					@keydown="
						(e: KeyboardEvent) => {
							if (e.key === 'Enter' || e.key === ' ') {
								e.preventDefault();
								setOpenState(!isOpen);
							}
						}
					"
				/>
				<Button
					v-if="clearable && selected && !disabled"
					type="button"
					variant="ghost"
					size="icon-xs"
					class="dates-dp-clear"
					aria-label="Clear selected date"
					@click="handleClear"
				>
					<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</Button>
			</PopoverAnchor>

			<PopoverContent
				:id="panelId"
				:side="side"
				:align="align"
				:side-offset="6"
				class="dates-dp-panel"
				role="dialog"
				aria-modal="true"
				:aria-labelledby="triggerId"
				:data-open="isOpen"
			>
				<Calendar
					mode="single"
					:size="size"
					:locale="locale"
					:selected="selected"
					:month="viewMonth"
					@month-change="(m) => (viewMonth = startOfMonth(m))"
					@select="handleSelect"
				/>
			</PopoverContent>
		</Popover>
	</div>
</template>
