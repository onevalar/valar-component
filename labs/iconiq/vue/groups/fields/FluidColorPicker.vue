<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { Input as ValarInput } from "@valar/vue-ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/vue-ui/popover";
import {
	buildColorDetail,
	clamp,
	COLOR_PRESETS,
	formatColorByMode,
	hsvToRgb,
	parseHex,
	rgbToHsv,
	type ColorDetail,
	type ColorFormat,
	type HsvColor,
} from "../../../groups/fields/data";

const props = withDefaults(
	defineProps<{
		defaultValue?: string;
		variant?: "inline" | "popover";
		presets?: string[];
		showAlpha?: boolean;
		showCopy?: boolean;
		showEyedropper?: boolean;
		disabled?: boolean;
		name?: string;
	}>(),
	{
		defaultValue: "#3B82F6",
		variant: "inline",
		presets: () => COLOR_PRESETS,
		showAlpha: true,
		showCopy: true,
		showEyedropper: true,
		disabled: false,
		name: "brand-color",
	}
);

const emit = defineEmits<{
	change: [hex: string, detail: ColorDetail];
	commit: [hex: string, detail: ColorDetail];
	eyedropperUnsupported: [];
}>();

const id = useId();
const rootRef = ref<HTMLDivElement | null>(null);
const svRef = ref<HTMLDivElement | null>(null);
const hueRef = ref<HTMLDivElement | null>(null);
const alphaRef = ref<HTMLDivElement | null>(null);

const initialParsed = parseHex(props.defaultValue) ?? { r: 59, g: 130, b: 246, alpha: 100 };
const hsv = ref<HsvColor>(rgbToHsv(initialParsed));
const alpha = ref<number>(initialParsed.alpha ?? 100);
const format = ref<ColorFormat>("HEX");
const open = ref(false);
const copied = ref(false);
const draft = ref<string | null>(null);

const rgb = computed(() => hsvToRgb(hsv.value));
const detail = computed(() => buildColorDetail(rgb.value, props.showAlpha ? alpha.value : 100));
const formatted = computed(() => formatColorByMode(detail.value, format.value));
const pureHex = computed(() => {
	const c = hsvToRgb({ h: hsv.value.h, s: 100, v: 100 });
	return `rgb(${c.r}, ${c.g}, ${c.b})`;
});
const previewCss = computed(
	() => `rgba(${rgb.value.r}, ${rgb.value.g}, ${rgb.value.b}, ${(props.showAlpha ? alpha.value : 100) / 100})`
);

function emitColor(nextHsv: HsvColor, nextAlpha: number, commit: boolean) {
	const nextRgb = hsvToRgb(nextHsv);
	const nextDetail = buildColorDetail(nextRgb, props.showAlpha ? nextAlpha : 100);
	hsv.value = nextHsv;
	alpha.value = props.showAlpha ? clamp(Math.round(nextAlpha), 0, 100) : 100;
	emit("change", nextDetail.hex, nextDetail);
	if (commit) emit("commit", nextDetail.hex, nextDetail);
}

function startDrag(
	el: HTMLDivElement | null,
	e: PointerEvent,
	onMove: (rx: number, ry: number, done: boolean) => void
) {
	if (props.disabled || !el) return;
	e.preventDefault();
	const calc = (cx: number, cy: number) => {
		const rect = el.getBoundingClientRect();
		return {
			rx: clamp((cx - rect.left) / Math.max(1, rect.width), 0, 1),
			ry: clamp((cy - rect.top) / Math.max(1, rect.height), 0, 1),
		};
	};
	const first = calc(e.clientX, e.clientY);
	onMove(first.rx, first.ry, false);
	const move = (ev: PointerEvent) => {
		const pt = calc(ev.clientX, ev.clientY);
		onMove(pt.rx, pt.ry, false);
	};
	const up = (ev: PointerEvent) => {
		const pt = calc(ev.clientX, ev.clientY);
		onMove(pt.rx, pt.ry, true);
		window.removeEventListener("pointermove", move);
		window.removeEventListener("pointerup", up);
	};
	window.addEventListener("pointermove", move);
	window.addEventListener("pointerup", up);
}

function onSvKeyDown(e: KeyboardEvent) {
	if (props.disabled) return;
	const step = e.shiftKey ? 10 : 2;
	if (e.key === "ArrowRight") {
		e.preventDefault();
		emitColor({ ...hsv.value, s: clamp(hsv.value.s + step, 0, 100) }, alpha.value, true);
	} else if (e.key === "ArrowLeft") {
		e.preventDefault();
		emitColor({ ...hsv.value, s: clamp(hsv.value.s - step, 0, 100) }, alpha.value, true);
	} else if (e.key === "ArrowUp") {
		e.preventDefault();
		emitColor({ ...hsv.value, v: clamp(hsv.value.v + step, 0, 100) }, alpha.value, true);
	} else if (e.key === "ArrowDown") {
		e.preventDefault();
		emitColor({ ...hsv.value, v: clamp(hsv.value.v - step, 0, 100) }, alpha.value, true);
	}
}

function onSliderKeyDown(kind: "hue" | "alpha", e: KeyboardEvent) {
	if (props.disabled) return;
	if (e.key === "Home") {
		e.preventDefault();
		if (kind === "hue") emitColor({ ...hsv.value, h: 0 }, alpha.value, true);
		else emitColor(hsv.value, 0, true);
		return;
	}
	if (e.key === "End") {
		e.preventDefault();
		if (kind === "hue") emitColor({ ...hsv.value, h: 360 }, alpha.value, true);
		else emitColor(hsv.value, 100, true);
		return;
	}
	const delta =
		e.key === "ArrowRight" || e.key === "ArrowUp"
			? 1
			: e.key === "ArrowLeft" || e.key === "ArrowDown"
				? -1
				: 0;
	if (!delta) return;
	e.preventDefault();
	if (kind === "hue") {
		emitColor(
			{ ...hsv.value, h: clamp(hsv.value.h + delta * (e.shiftKey ? 15 : 5), 0, 360) },
			alpha.value,
			true
		);
	} else {
		emitColor(hsv.value, clamp(alpha.value + delta * (e.shiftKey ? 10 : 2), 0, 100), true);
	}
}

function selectPreset(p: string) {
	const parsed = parseHex(p);
	if (parsed) emitColor(rgbToHsv(parsed), parsed.alpha ?? 100, true);
}

function commitDraft() {
	if (draft.value === null) return;
	const parsed = parseHex(draft.value);
	draft.value = null;
	if (!parsed) return;
	emitColor(rgbToHsv(parsed), parsed.alpha ?? alpha.value, true);
}

async function handleCopy() {
	try {
		await navigator.clipboard?.writeText(formatted.value);
	} catch {
		// Clipboard may be blocked in headless mode
	}
	copied.value = true;
	setTimeout(() => {
		copied.value = false;
	}, 1200);
}

async function handleEyedropper() {
	const EyeDropperCtor = (
		window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }
	).EyeDropper;
	if (!EyeDropperCtor) {
		emit("eyedropperUnsupported");
		return;
	}
	try {
		const res = await new EyeDropperCtor().open();
		const parsed = parseHex(res.sRGBHex);
		if (parsed) emitColor(rgbToHsv(parsed), 100, true);
	} catch {
		// user canceled
	}
}
</script>

<template>
	<div ref="rootRef" class="vlf-stage" style="align-items: center">
		<input type="hidden" :name="name" :value="detail.hex" :disabled="disabled" />
		<div v-if="variant === 'popover'" class="vlf-anchor" style="max-width: 268px">
			<Popover :open="open" @update:open="(next) => !disabled && (open = next)">
				<PopoverTrigger as-child :disabled="disabled">
					<button
						:id="id"
						type="button"
						class="vlf-trigger"
						aria-haspopup="dialog"
						:disabled="disabled"
					>
						<span class="vlf-option-row">
							<span class="vlf-cp-chip" :style="{ background: previewCss }" />
							<span>{{ detail.hex }}</span>
						</span>
						<span class="vlf-chevron" :data-open="open ? 'true' : 'false'">▾</span>
					</button>
				</PopoverTrigger>
				<PopoverContent side="bottom" align="start" :side-offset="4" class="vlf-popup vlf-cp-popover">
					<div
						class="vlf-cp-panel"
						:data-disabled="disabled ? 'true' : undefined"
						role="group"
						aria-label="取色面板"
					>
						<div class="vlf-cp-presets" role="group" aria-label="预设色块">
							<button
								v-for="p in presets"
								:key="p"
								type="button"
								class="vlf-cp-swatch"
								:style="{ background: p }"
								:aria-label="`选择颜色 ${p}`"
								:aria-pressed="detail.hex.toUpperCase().startsWith(p.toUpperCase())"
								:disabled="disabled"
								@click="selectPreset(p)"
							/>
						</div>
						<div
							ref="svRef"
							class="vlf-cp-sv"
							:style="{ backgroundColor: pureHex }"
							:tabindex="disabled ? -1 : 0"
							role="slider"
							aria-label="饱和度与明度"
							:aria-valuetext="`饱和度 ${Math.round(hsv.s)}%，明度 ${Math.round(hsv.v)}%`"
							@pointerdown="
								startDrag(svRef, $event, (rx, ry, done) =>
									emitColor({ ...hsv, s: rx * 100, v: (1 - ry) * 100 }, alpha, done)
								)
							"
							@keydown="onSvKeyDown"
						>
							<span
								class="vlf-cp-thumb"
								:style="{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, background: previewCss }"
							/>
						</div>
						<div class="vlf-cp-sliders">
							<div
								ref="hueRef"
								class="vlf-cp-track vlf-cp-hue"
								:tabindex="disabled ? -1 : 0"
								role="slider"
								aria-label="色相"
								aria-valuemin="0"
								aria-valuemax="360"
								:aria-valuenow="Math.round(hsv.h)"
								@pointerdown="
									startDrag(hueRef, $event, (rx, _ry, done) =>
										emitColor({ ...hsv, h: Math.round(rx * 360) }, alpha, done)
									)
								"
								@keydown="onSliderKeyDown('hue', $event)"
							>
								<span class="vlf-cp-slider-thumb" :style="{ left: `${(hsv.h / 360) * 100}%` }" />
							</div>
							<div
								v-if="showAlpha"
								ref="alphaRef"
								class="vlf-cp-track vlf-cp-alpha"
								:tabindex="disabled ? -1 : 0"
								role="slider"
								aria-label="透明度"
								aria-valuemin="0"
								aria-valuemax="100"
								:aria-valuenow="alpha"
								@pointerdown="
									startDrag(alphaRef, $event, (rx, _ry, done) =>
										emitColor(hsv, Math.round(rx * 100), done)
									)
								"
								@keydown="onSliderKeyDown('alpha', $event)"
							>
								<span
									class="vlf-cp-alpha-grad"
									:style="{
										background: `linear-gradient(to right, rgba(${rgb.r},${rgb.g},${rgb.b},0), rgb(${rgb.r},${rgb.g},${rgb.b}))`,
									}"
								/>
								<span class="vlf-cp-slider-thumb" :style="{ left: `${alpha}%` }" />
							</div>
						</div>
						<div class="vlf-cp-footer">
							<select
								v-model="format"
								class="vlf-cp-format"
								aria-label="颜色格式"
								:disabled="disabled"
							>
								<option value="HEX">HEX</option>
								<option value="RGB">RGB</option>
								<option value="HSL">HSL</option>
								<option value="OKLCH">OKLCH</option>
							</select>
							<ValarInput
								class="vlf-cp-readout"
								aria-label="颜色值"
								:disabled="disabled"
								:model-value="draft ?? formatted"
								@focus="draft = formatted"
								@update:model-value="(next) => (draft = String(next ?? ''))"
								@blur="commitDraft"
								@keydown.enter="commitDraft"
								@keydown.escape="draft = null"
							/>
							<button
								v-if="showCopy"
								type="button"
								class="vlf-icon-btn"
								:aria-label="copied ? '已复制' : '复制颜色'"
								:disabled="disabled"
								@click="handleCopy"
							>
								{{ copied ? "✓" : "⎘" }}
							</button>
							<button
								v-if="showEyedropper"
								type="button"
								class="vlf-icon-btn"
								aria-label="屏幕吸管"
								:disabled="disabled"
								@click="handleEyedropper"
							>
								◎
							</button>
						</div>
					</div>
				</PopoverContent>
			</Popover>
		</div>

		<div
			v-else
			class="vlf-cp-panel"
			:data-disabled="disabled ? 'true' : undefined"
			role="group"
			aria-label="取色面板"
		>
			<div class="vlf-cp-presets" role="group" aria-label="预设色块">
				<button
					v-for="p in presets"
					:key="p"
					type="button"
					class="vlf-cp-swatch"
					:style="{ background: p }"
					:aria-label="`选择颜色 ${p}`"
					:aria-pressed="detail.hex.toUpperCase().startsWith(p.toUpperCase())"
					:disabled="disabled"
					@click="selectPreset(p)"
				/>
			</div>
			<div
				ref="svRef"
				class="vlf-cp-sv"
				:style="{ backgroundColor: pureHex }"
				:tabindex="disabled ? -1 : 0"
				role="slider"
				aria-label="饱和度与明度"
				:aria-valuetext="`饱和度 ${Math.round(hsv.s)}%，明度 ${Math.round(hsv.v)}%`"
				@pointerdown="
					startDrag(svRef, $event, (rx, ry, done) =>
						emitColor({ ...hsv, s: rx * 100, v: (1 - ry) * 100 }, alpha, done)
					)
				"
				@keydown="onSvKeyDown"
			>
				<span
					class="vlf-cp-thumb"
					:style="{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, background: previewCss }"
				/>
			</div>
			<div class="vlf-cp-sliders">
				<div
					ref="hueRef"
					class="vlf-cp-track vlf-cp-hue"
					:tabindex="disabled ? -1 : 0"
					role="slider"
					aria-label="色相"
					aria-valuemin="0"
					aria-valuemax="360"
					:aria-valuenow="Math.round(hsv.h)"
					@pointerdown="
						startDrag(hueRef, $event, (rx, _ry, done) =>
							emitColor({ ...hsv, h: Math.round(rx * 360) }, alpha, done)
						)
					"
					@keydown="onSliderKeyDown('hue', $event)"
				>
					<span class="vlf-cp-slider-thumb" :style="{ left: `${(hsv.h / 360) * 100}%` }" />
				</div>
				<div
					v-if="showAlpha"
					ref="alphaRef"
					class="vlf-cp-track vlf-cp-alpha"
					:tabindex="disabled ? -1 : 0"
					role="slider"
					aria-label="透明度"
					aria-valuemin="0"
					aria-valuemax="100"
					:aria-valuenow="alpha"
					@pointerdown="
						startDrag(alphaRef, $event, (rx, _ry, done) =>
							emitColor(hsv, Math.round(rx * 100), done)
						)
					"
					@keydown="onSliderKeyDown('alpha', $event)"
				>
					<span
						class="vlf-cp-alpha-grad"
						:style="{
							background: `linear-gradient(to right, rgba(${rgb.r},${rgb.g},${rgb.b},0), rgb(${rgb.r},${rgb.g},${rgb.b}))`,
						}"
					/>
					<span class="vlf-cp-slider-thumb" :style="{ left: `${alpha}%` }" />
				</div>
			</div>
			<div class="vlf-cp-footer">
				<select v-model="format" class="vlf-cp-format" aria-label="颜色格式" :disabled="disabled">
					<option value="HEX">HEX</option>
					<option value="RGB">RGB</option>
					<option value="HSL">HSL</option>
					<option value="OKLCH">OKLCH</option>
				</select>
				<ValarInput
					class="vlf-cp-readout"
					aria-label="颜色值"
					:disabled="disabled"
					:model-value="draft ?? formatted"
					@focus="draft = formatted"
					@update:model-value="(next) => (draft = String(next ?? ''))"
					@blur="commitDraft"
					@keydown.enter="commitDraft"
					@keydown.escape="draft = null"
				/>
				<button
					v-if="showCopy"
					type="button"
					class="vlf-icon-btn"
					:aria-label="copied ? '已复制' : '复制颜色'"
					:disabled="disabled"
					@click="handleCopy"
				>
					{{ copied ? "✓" : "⎘" }}
				</button>
				<button
					v-if="showEyedropper"
					type="button"
					class="vlf-icon-btn"
					aria-label="屏幕吸管"
					:disabled="disabled"
					@click="handleEyedropper"
				>
					◎
				</button>
			</div>
		</div>
	</div>
</template>
