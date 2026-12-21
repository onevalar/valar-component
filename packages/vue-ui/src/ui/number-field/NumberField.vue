<script lang="ts">
import type { HTMLAttributes } from "vue";

export interface NumberFieldProps {
	modelValue?: number;
	defaultValue?: number;
	min?: number;
	max?: number;
	step?: number;
	locale?: string;
	formatOptions?: Intl.NumberFormatOptions;
	decrementLabel?: string;
	incrementLabel?: string;
	invalidMessage?: string;
	layout?: "split" | "inline" | "stacked" | "scrub";
	controls?: "always" | "hover";
	stepperIcon?: "plus-minus" | "arrows";
	dividers?: boolean;
	/** Optional short leading label (e.g. "X", "Y", "Z") displayed inside the field. Purely visual — does not attach horizontal drag. */
	prefix?: string;
	class?: HTMLAttributes["class"];
	name?: string;
	form?: string;
	disabled?: boolean;
	readonly?: boolean;
	required?: boolean;
}
</script>

<script setup lang="ts">
import { NumberParser } from "@internationalized/number";
import { cn } from "cn";
import {
	computed,
	getCurrentInstance,
	nextTick,
	onMounted,
	onUnmounted,
	ref,
	useTemplateRef,
	watch,
	watchPostEffect,
} from "vue";

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<NumberFieldProps>(), {
	step: 1,
	locale: "zh-CN",
	decrementLabel: "减小",
	incrementLabel: "增大",
	invalidMessage: "请输入有效的数字。",
	layout: "split",
	controls: "always",
	stepperIcon: "plus-minus",
	dividers: undefined,
});
const emit = defineEmits<{
	"update:modelValue": [value: number | undefined];
	input: [event: Event];
	blur: [event: FocusEvent];
	keydown: [event: KeyboardEvent];
	compositionstart: [event: CompositionEvent];
	compositionend: [event: CompositionEvent];
}>();

const root = useTemplateRef<HTMLDivElement>("root");
const input = useTemplateRef<HTMLInputElement>("input");
defineExpose({ input });
// An explicitly bound undefined model is empty, not uncontrolled.
const vnodeProps = getCurrentInstance()?.vnode.props ?? {};
const controlled =
	Object.hasOwn(vnodeProps, "modelValue") || Object.hasOwn(vnodeProps, "model-value");
const local = ref(props.defaultValue);
const value = computed(() => (controlled ? props.modelValue : local.value));
const initialValue = value.value;
const optionsKey = computed(() => JSON.stringify(props.formatOptions ?? {}));
const formatters = computed(() => {
	const options: Intl.NumberFormatOptions = JSON.parse(optionsKey.value);
	return {
		formatter: new Intl.NumberFormat(props.locale, {
			...(!options.style || options.style === "decimal" ? { maximumFractionDigits: 12 } : {}),
			...options,
		}),
		parser: new NumberParser(props.locale, options),
	};
});
function format(next: number | undefined) {
	return next === undefined ? "" : formatters.value.formatter.format(next);
}
function parse(raw: string) {
	if (!raw.trim()) return undefined;
	const parsed = formatters.value.parser.parse(raw);
	return Number.isFinite(parsed) ? parsed : undefined;
}
const text = ref(format(value.value));
let candidate = value.value;
let composing = false;
watch([value, formatters], ([next, formats], [, previousFormats]) => {
	if (!Object.is(candidate, next) || formats !== previousFormats) text.value = format(next);
	candidate = next;
});

function isInvalid(raw: string) {
	if (!raw.trim()) return false;
	const parsed = parse(raw);
	return (
		parsed === undefined ||
		(props.min !== undefined && parsed < props.min) ||
		(props.max !== undefined && parsed > props.max)
	);
}
const invalid = computed(() => isInvalid(text.value));
function setValidity(invalid: boolean) {
	input.value?.setCustomValidity(
		!props.disabled && !props.readonly && invalid ? props.invalidMessage : ""
	);
}
watchPostEffect(() => setValidity(invalid.value));

function write(raw: string, next: number | undefined) {
	text.value = raw;
	candidate = next;
	// Native implicit submission after Enter must see validity for the committed text.
	setValidity(invalid.value);
	if (Object.is(next, value.value)) return;
	if (!controlled) local.value = next;
	emit("update:modelValue", next);
}
function edit(raw: string) {
	if (props.disabled || props.readonly) return;
	if (composing) text.value = raw;
	else write(raw, parse(raw));
}

const increment = computed(() => (Number.isFinite(props.step) && props.step > 0 ? props.step : 1));
const base = computed(() => props.min ?? 0);
function normalize(number: number) {
	const snapped =
		base.value + Math.round((number - base.value) / increment.value) * increment.value;
	return Math.min(
		props.max ?? Infinity,
		Math.max(props.min ?? -Infinity, Number(snapped.toPrecision(15)))
	);
}
function apply(number: number) {
	const formatted = format(normalize(number));
	write(formatted, parse(formatted));
}
function commit(raw: string) {
	if (composing || props.disabled || props.readonly) return;
	const parsed = parse(raw);
	if (parsed !== undefined) apply(parsed);
	else if (!raw.trim()) write(raw, undefined);
}
function spin(direction: number) {
	if (composing || props.disabled || props.readonly) return;
	const current = parse(text.value);
	const position = ((current ?? base.value) - base.value) / increment.value;
	const grid =
		direction > 0
			? Math.floor(position + 1e-10) + direction
			: Math.ceil(position - 1e-10) + direction;
	apply(
		current === undefined
			? (props.min ?? Math.min(0, props.max ?? 0))
			: base.value + grid * increment.value
	);
	input.value?.focus();
}
function keydown(event: KeyboardEvent) {
	emit("keydown", event);
	if (
		event.defaultPrevented ||
		event.isComposing ||
		event.keyCode === 229 ||
		composing ||
		props.disabled ||
		props.readonly
	)
		return;
	if (event.key === "ArrowUp" || event.key === "ArrowDown") {
		event.preventDefault();
		spin(event.key === "ArrowUp" ? 1 : -1);
	} else if (event.key === "PageUp" || event.key === "PageDown") {
		event.preventDefault();
		spin(event.key === "PageUp" ? 10 : -10);
	} else if (event.key === "Home" && props.min !== undefined) {
		event.preventDefault();
		write(format(props.min), props.min);
	} else if (event.key === "End" && props.max !== undefined) {
		event.preventDefault();
		write(format(props.max), props.max);
	} else if (event.key === "Enter" && input.value) commit(input.value.value);
}
function onInput(event: Event) {
	edit((event.currentTarget as HTMLInputElement).value);
	emit("input", event);
}
function onFocus() {
	focused.value = true;
}
function onBlur(event: FocusEvent) {
	focused.value = false;
	commit((event.currentTarget as HTMLInputElement).value);
	emit("blur", event);
	nextTick(measureOverflow);
}
function onCompositionStart(event: CompositionEvent) {
	composing = true;
	emit("compositionstart", event);
}
function onCompositionEnd(event: CompositionEvent) {
	composing = false;
	edit((event.currentTarget as HTMLInputElement).value);
	emit("compositionend", event);
}

let timer: ReturnType<typeof setTimeout>;
let ownerDocument: Document | undefined;
let resizeObserver: ResizeObserver | undefined;

const hovered = ref(false);
const focused = ref(false);
const scrubbing = ref(false);
const overflowing = ref(false);
const tooltipPos = ref<{ left: number; top: number } | null>(null);

function measureOverflow() {
	const el = input.value;
	if (!el) {
		overflowing.value = false;
		return;
	}
	overflowing.value = el.scrollWidth > el.clientWidth + 1;
}

function updateTooltipPosition() {
	const el = root.value;
	if (!el) {
		tooltipPos.value = null;
		return;
	}
	const rect = el.getBoundingClientRect();
	const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
	const left = Math.min(vw - 12, Math.max(12, rect.left + rect.width / 2));
	tooltipPos.value = { left, top: rect.top - 6 };
}

const showOverflowFade = computed(() => overflowing.value && !focused.value);
const showValueTooltip = computed(
	() => overflowing.value && (hovered.value || scrubbing.value) && text.value.trim().length > 0
);

watch([text, hovered, focused, scrubbing], () => {
	nextTick(() => {
		measureOverflow();
		if (showValueTooltip.value) updateTooltipPosition();
	});
});

function onRootPointerEnter() {
	hovered.value = true;
	nextTick(() => {
		measureOverflow();
		updateTooltipPosition();
	});
}

function onRootPointerLeave() {
	hovered.value = false;
}

let scrubState: {
	pointerId: number;
	startY: number;
	startValue: number;
	moved: boolean;
	clickedUpperHalf: boolean;
} | null = null;

function restoreBodyCursor() {
	if (typeof document === "undefined") return;
	document.body.style.cursor = "";
	document.body.style.userSelect = "";
}

function onScrubPointerDown(event: PointerEvent) {
	if (props.disabled || props.readonly || event.button !== 0) return;
	event.preventDefault();
	const el = event.currentTarget as HTMLElement;
	const current = parse(text.value);
	const rect = el.getBoundingClientRect();
	scrubState = {
		pointerId: event.pointerId,
		startY: event.clientY,
		startValue: current ?? base.value,
		moved: false,
		clickedUpperHalf: event.clientY < rect.top + rect.height * 0.5,
	};
	try {
		el.setPointerCapture(event.pointerId);
	} catch {
		// Synthetic events in tests may omit pointer capture support.
	}
	scrubbing.value = true;
	updateTooltipPosition();
	if (typeof document !== "undefined") {
		document.body.style.cursor = "ns-resize";
		document.body.style.userSelect = "none";
	}
}

function onScrubPointerMove(event: PointerEvent) {
	if (!scrubState || event.pointerId !== scrubState.pointerId) return;
	const dy = scrubState.startY - event.clientY;
	if (!scrubState.moved && Math.abs(dy) < 3) return;
	scrubState.moved = true;
	const multiplier = event.shiftKey ? 10 : event.altKey ? 0.2 : 1;
	const deltaSteps = Math.round(dy / 5);
	apply(scrubState.startValue + deltaSteps * increment.value * multiplier);
}

function onScrubPointerEnd(event: PointerEvent) {
	if (!scrubState || event.pointerId !== scrubState.pointerId) return;
	const session = scrubState;
	scrubState = null;
	scrubbing.value = false;
	restoreBodyCursor();
	const el = event.currentTarget as HTMLElement;
	try {
		if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
	} catch {
		// Ignore capture release errors on synthetic events.
	}
	if (!session.moved) {
		spin(session.clickedUpperHalf ? 1 : -1);
	}
}

function handleReset(event: Event) {
	const control = input.value;
	if (!control || control.form !== event.target) return;
	clearTimeout(timer);
	// Wait for the browser to finish restoring the native inputs.
	timer = setTimeout(() => {
		if (event.defaultPrevented) return;
		composing = false;
		const formatted = format(initialValue);
		control.value = formatted;
		write(formatted, initialValue);
	}, 0);
}
onMounted(() => {
	ownerDocument = input.value?.ownerDocument;
	ownerDocument?.addEventListener("reset", handleReset, true);
	if (typeof ResizeObserver !== "undefined" && input.value) {
		resizeObserver = new ResizeObserver(() => measureOverflow());
		resizeObserver.observe(input.value);
	}
	nextTick(measureOverflow);
});
onUnmounted(() => {
	clearTimeout(timer);
	resizeObserver?.disconnect();
	if (scrubState) {
		scrubState = null;
		restoreBodyCursor();
	}
	ownerDocument?.removeEventListener("reset", handleReset, true);
});

const showDividers = computed(
	() => props.dividers ?? (props.layout === "split" && props.controls === "always")
);
const buttonClass =
	"inline-flex size-full w-auto aspect-square shrink-0 items-center justify-center text-[14px] text-muted-foreground transition-[opacity,background-color,color] duration-150 motion-reduce:transition-none hover:bg-accent hover:text-foreground focus-visible:outline-solid focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring disabled:opacity-40";
</script>

<template>
	<div
		ref="root"
		data-slot="number-field"
		:data-layout="layout"
		:data-controls="controls"
		:data-stepper-icon="stepperIcon"
		:data-dividers="showDividers ? 'true' : 'false'"
		:data-scrubbing="scrubbing ? 'true' : undefined"
		:data-overflowing="overflowing ? 'true' : undefined"
		:data-disabled="disabled || undefined"
		:class="
			cn(
				'group/number-field flex h-8 min-h-8 w-full items-center rounded-md border-[0.5px] border-input bg-white text-foreground transition-colors duration-150 has-aria-invalid:border-destructive has-aria-invalid:ring-1 has-aria-invalid:ring-destructive/20 has-aria-invalid:ring-inset has-[>[data-slot=number-field-input]:focus-visible]:border-ring has-[>[data-slot=number-field-input]:focus-visible]:outline-1 has-[>[data-slot=number-field-input]:focus-visible]:-outline-offset-1 has-[>[data-slot=number-field-input]:focus-visible]:outline-ring has-[>[data-slot=number-field-input]:focus-visible]:outline-solid data-[scrubbing=true]:border-ring data-[scrubbing=true]:outline-1 data-[scrubbing=true]:-outline-offset-1 data-[scrubbing=true]:outline-ring data-[scrubbing=true]:outline-solid motion-reduce:transition-none dark:bg-[#141518] dark:has-aria-invalid:ring-destructive/40 data-[controls=hover]:not-hover:not-focus-within:not-data-[scrubbing=true]:[&>[data-slot=number-field-controls]]:pointer-events-none data-[controls=hover]:not-hover:not-focus-within:not-data-[scrubbing=true]:[&>[data-slot=number-field-controls]]:opacity-0 pointer-coarse:[&>[data-slot=number-field-controls]]:pointer-events-auto! pointer-coarse:[&>[data-slot=number-field-controls]]:opacity-100! data-[controls=hover]:not-hover:not-focus-within:[&>button]:pointer-events-none data-[controls=hover]:not-hover:not-focus-within:[&>button]:opacity-0 pointer-coarse:[&>button]:pointer-events-auto! pointer-coarse:[&>button]:opacity-100!',
				props.class
			)
		"
		@pointerenter="onRootPointerEnter"
		@pointerleave="onRootPointerLeave"
	>
		<button
			v-if="layout === 'split'"
			type="button"
			data-slot="number-field-decrement"
			:aria-label="decrementLabel"
			:disabled="disabled || readonly || (value !== undefined && min !== undefined && value <= min)"
			:class="[
				buttonClass,
				'rounded-s-md group-data-[dividers=true]/number-field:border-e-[0.5px] group-data-[dividers=true]/number-field:border-input',
			]"
			@pointerdown.prevent
			@click="spin(-1)"
		>
			<svg
				v-if="stepperIcon === 'arrows'"
				viewBox="0 0 24 24"
				class="size-3.5 rtl:rotate-180"
				fill="none"
				stroke="currentColor"
				stroke-width="1.75"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="m15 18-6-6 6-6" />
			</svg>
			<template v-else>−</template>
		</button>
		<span
			v-if="prefix || $slots.prefix"
			data-slot="number-field-prefix"
			aria-hidden="true"
			class="inline-flex h-full shrink-0 items-center ps-2.5 pe-0.5 text-xs font-medium text-muted-foreground select-none"
			@pointerdown.prevent="input?.focus()"
		>
			<slot name="prefix">{{ prefix }}</slot>
		</span>
		<input
			v-bind="$attrs"
			ref="input"
			type="text"
			role="spinbutton"
			inputmode="decimal"
			data-slot="number-field-input"
			:class="
				cn(
					'h-full w-full min-w-0 bg-transparent px-2 text-center text-[13px] tabular-nums outline-none group-has-[>[data-slot=number-field-prefix]]/number-field:ps-1.5 group-data-[layout=inline]/number-field:ps-3 group-data-[layout=inline]/number-field:pe-1 group-data-[layout=inline]/number-field:text-start group-data-[layout=scrub]/number-field:ps-3 group-data-[layout=scrub]/number-field:pe-1 group-data-[layout=scrub]/number-field:text-start group-data-[layout=stacked]/number-field:ps-3 group-data-[layout=stacked]/number-field:pe-1 group-data-[layout=stacked]/number-field:text-start disabled:cursor-not-allowed disabled:opacity-50',
					showOverflowFade && '[mask-image:linear-gradient(to_right,#000_calc(100%-16px),transparent_100%)]'
				)
			"
			:form="form"
			:disabled="disabled"
			:readonly="readonly"
			:required="required"
			:value="text"
			:aria-valuemin="min"
			:aria-valuemax="max"
			:aria-valuenow="value"
			:aria-valuetext="text"
			:aria-invalid="
				invalid || ($attrs['aria-invalid'] as HTMLAttributes['aria-invalid']) || undefined
			"
			@input="onInput"
			@focus="onFocus"
			@blur="onBlur"
			@keydown="keydown"
			@compositionstart="onCompositionStart"
			@compositionend="onCompositionEnd"
		/>
		<button
			v-if="layout === 'split'"
			type="button"
			data-slot="number-field-increment"
			:aria-label="incrementLabel"
			:disabled="disabled || readonly || (value !== undefined && max !== undefined && value >= max)"
			:class="[
				buttonClass,
				'rounded-e-md group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input',
			]"
			@pointerdown.prevent
			@click="spin(1)"
		>
			<svg
				v-if="stepperIcon === 'arrows'"
				viewBox="0 0 24 24"
				class="size-3.5 rtl:rotate-180"
				fill="none"
				stroke="currentColor"
				stroke-width="1.75"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="m9 18 6-6-6-6" />
			</svg>
			<template v-else>+</template>
		</button>
		<div
			v-else-if="layout === 'inline'"
			data-slot="number-field-controls"
			class="flex shrink-0 items-center gap-0.5 pe-1 transition-opacity duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input group-data-[dividers=true]/number-field:ps-1 motion-reduce:transition-none"
		>
			<button
				type="button"
				data-slot="number-field-decrement"
				:aria-label="decrementLabel"
				:disabled="
					disabled || readonly || (value !== undefined && min !== undefined && value <= min)
				"
				class="inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-[14px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				@pointerdown.prevent
				@click="spin(-1)"
			>
				<svg
					v-if="stepperIcon === 'arrows'"
					viewBox="0 0 24 24"
					class="size-3.5 rtl:rotate-180"
					fill="none"
					stroke="currentColor"
					stroke-width="1.75"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m15 18-6-6 6-6" />
				</svg>
				<template v-else>−</template>
			</button>
			<button
				type="button"
				data-slot="number-field-increment"
				:aria-label="incrementLabel"
				:disabled="
					disabled || readonly || (value !== undefined && max !== undefined && value >= max)
				"
				class="inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-[14px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				@pointerdown.prevent
				@click="spin(1)"
			>
				<svg
					v-if="stepperIcon === 'arrows'"
					viewBox="0 0 24 24"
					class="size-3.5 rtl:rotate-180"
					fill="none"
					stroke="currentColor"
					stroke-width="1.75"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m9 18 6-6-6-6" />
				</svg>
				<template v-else>+</template>
			</button>
		</div>
		<div
			v-else-if="layout === 'scrub'"
			data-slot="number-field-controls"
			class="flex shrink-0 items-center pe-1 transition-opacity duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input group-data-[dividers=true]/number-field:ps-1 motion-reduce:transition-none"
		>
			<span
				data-slot="number-field-scrub-handle"
				aria-hidden="true"
				:class="
					cn(
						'inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-muted-foreground transition-colors duration-150 select-none motion-reduce:transition-none',
						!disabled && !readonly && 'cursor-ns-resize hover:bg-accent hover:text-foreground',
						scrubbing && 'bg-accent text-foreground',
						(disabled || readonly) && 'opacity-35'
					)
				"
				@pointerdown="onScrubPointerDown"
				@pointermove="onScrubPointerMove"
				@pointerup="onScrubPointerEnd"
				@pointercancel="onScrubPointerEnd"
			>
				<svg
					viewBox="0 0 24 24"
					class="size-3.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.75"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="m7 15 5 5 5-5" />
					<path d="m7 9 5-5 5 5" />
				</svg>
			</span>
		</div>
		<div
			v-else
			data-slot="number-field-controls"
			class="flex w-6 shrink-0 flex-col self-stretch py-0.5 pe-0.5 transition-opacity duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input group-data-[dividers=true]/number-field:ps-0.5 motion-reduce:transition-none"
		>
			<button
				type="button"
				data-slot="number-field-increment"
				:aria-label="incrementLabel"
				:disabled="
					disabled || readonly || (value !== undefined && max !== undefined && value >= max)
				"
				class="inline-flex w-full flex-1 items-center justify-center rounded-t-[5px] rounded-b-[2px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				@pointerdown.prevent
				@click="spin(1)"
			>
				<svg
					viewBox="0 0 24 24"
					class="size-2.5"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m18 15-6-6-6 6" />
				</svg>
			</button>
			<button
				type="button"
				data-slot="number-field-decrement"
				:aria-label="decrementLabel"
				:disabled="
					disabled || readonly || (value !== undefined && min !== undefined && value <= min)
				"
				class="inline-flex w-full flex-1 items-center justify-center rounded-t-[2px] rounded-b-[5px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				@pointerdown.prevent
				@click="spin(-1)"
			>
				<svg
					viewBox="0 0 24 24"
					class="size-2.5"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m6 9 6 6 6-6" />
				</svg>
			</button>
		</div>
	</div>
	<Teleport to="body">
		<div
			v-if="showValueTooltip && tooltipPos"
			role="tooltip"
			data-slot="number-field-overflow-tooltip"
			class="cn-tooltip-content pointer-events-none fixed z-[9999] w-fit max-w-[min(20rem,calc(100vw-1rem))] -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2 py-1 font-mono text-xs tabular-nums text-popover-foreground shadow-md"
			:style="{ left: `${tooltipPos.left}px`, top: `${tooltipPos.top}px` }"
		>
			{{ text }}
		</div>
	</Teleport>
	<input
		v-if="name"
		type="hidden"
		:name="name"
		:form="form"
		:disabled="disabled"
		:value="value ?? ''"
	/>
</template>
