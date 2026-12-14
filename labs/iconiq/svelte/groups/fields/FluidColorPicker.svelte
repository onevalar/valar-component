<script lang="ts">
	import { untrack } from "svelte";
	import { Input as ValarInput } from "@valar/svelte-ui/input";
	import { Popover, PopoverContent, PopoverTrigger } from "@valar/svelte-ui/popover";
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

	let {
		defaultValue = "#3B82F6",
		variant = "inline",
		presets = COLOR_PRESETS,
		showAlpha = true,
		showCopy = true,
		showEyedropper = true,
		disabled = false,
		name = "brand-color",
		onChange,
		onValueCommit,
		onEyedropperUnsupported,
	}: {
		defaultValue?: string;
		variant?: "inline" | "popover";
		presets?: string[];
		showAlpha?: boolean;
		showCopy?: boolean;
		showEyedropper?: boolean;
		disabled?: boolean;
		name?: string;
		onChange?: (hex: string, detail: ColorDetail) => void;
		onValueCommit?: (hex: string, detail: ColorDetail) => void;
		onEyedropperUnsupported?: () => void;
	} = $props();

	const id = $props.id();
	let rootEl: HTMLDivElement | undefined;
	let svEl = $state<HTMLDivElement | undefined>();
	let hueEl = $state<HTMLDivElement | undefined>();
	let alphaEl = $state<HTMLDivElement | undefined>();

	function initColor(hex: string) {
		const p = parseHex(hex) ?? { r: 59, g: 130, b: 246, alpha: 100 };
		return { hsv: rgbToHsv(p), alpha: p.alpha ?? 100 };
	}
	const seed = initColor(untrack(() => defaultValue));
	let hsv = $state<HsvColor>(seed.hsv);
	let alpha = $state<number>(seed.alpha);
	let format = $state<ColorFormat>("HEX");
	let open = $state(false);
	let copied = $state(false);
	let draft = $state<string | null>(null);

	const rgb = $derived(hsvToRgb(hsv));
	const detail = $derived(buildColorDetail(rgb, showAlpha ? alpha : 100));
	const formatted = $derived(formatColorByMode(detail, format));
	const pureHex = $derived.by(() => {
		const c = hsvToRgb({ h: hsv.h, s: 100, v: 100 });
		return `rgb(${c.r}, ${c.g}, ${c.b})`;
	});
	const previewCss = $derived(
		`rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(showAlpha ? alpha : 100) / 100})`
	);

	function emitColor(nextHsv: HsvColor, nextAlpha: number, commit: boolean) {
		const nextRgb = hsvToRgb(nextHsv);
		const nextDetail = buildColorDetail(nextRgb, showAlpha ? nextAlpha : 100);
		hsv = nextHsv;
		alpha = showAlpha ? clamp(Math.round(nextAlpha), 0, 100) : 100;
		onChange?.(nextDetail.hex, nextDetail);
		if (commit) onValueCommit?.(nextDetail.hex, nextDetail);
	}

	function startDrag(
		el: HTMLDivElement | undefined,
		e: PointerEvent,
		onMove: (rx: number, ry: number, done: boolean) => void
	) {
		if (disabled || !el) return;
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
		if (disabled) return;
		const step = e.shiftKey ? 10 : 2;
		if (e.key === "ArrowRight") {
			e.preventDefault();
			emitColor({ ...hsv, s: clamp(hsv.s + step, 0, 100) }, alpha, true);
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			emitColor({ ...hsv, s: clamp(hsv.s - step, 0, 100) }, alpha, true);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			emitColor({ ...hsv, v: clamp(hsv.v + step, 0, 100) }, alpha, true);
		} else if (e.key === "ArrowDown") {
			e.preventDefault();
			emitColor({ ...hsv, v: clamp(hsv.v - step, 0, 100) }, alpha, true);
		}
	}

	function onSliderKeyDown(kind: "hue" | "alpha", e: KeyboardEvent) {
		if (disabled) return;
		if (e.key === "Home") {
			e.preventDefault();
			if (kind === "hue") emitColor({ ...hsv, h: 0 }, alpha, true);
			else emitColor(hsv, 0, true);
			return;
		}
		if (e.key === "End") {
			e.preventDefault();
			if (kind === "hue") emitColor({ ...hsv, h: 360 }, alpha, true);
			else emitColor(hsv, 100, true);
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
			emitColor({ ...hsv, h: clamp(hsv.h + delta * (e.shiftKey ? 15 : 5), 0, 360) }, alpha, true);
		} else {
			emitColor(hsv, clamp(alpha + delta * (e.shiftKey ? 10 : 2), 0, 100), true);
		}
	}

	function selectPreset(p: string) {
		const parsed = parseHex(p);
		if (parsed) emitColor(rgbToHsv(parsed), parsed.alpha ?? 100, true);
	}

	function commitDraft() {
		if (draft === null) return;
		const parsed = parseHex(draft);
		draft = null;
		if (!parsed) return;
		emitColor(rgbToHsv(parsed), parsed.alpha ?? alpha, true);
	}

	async function handleCopy() {
		try {
			await navigator.clipboard?.writeText(formatted);
		} catch {
			// Clipboard API may be unavailable in headless mode
		}
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 1200);
	}

	async function handleEyedropper() {
		const EyeDropperCtor = (
			window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }
		).EyeDropper;
		if (!EyeDropperCtor) {
			onEyedropperUnsupported?.();
			return;
		}
		try {
			const res = await new EyeDropperCtor().open();
			const parsed = parseHex(res.sRGBHex);
			if (parsed) emitColor(rgbToHsv(parsed), 100, true);
		} catch {
			// canceled
		}
	}
</script>

{#snippet panel()}
	<div
		class="vlf-cp-panel"
		data-disabled={disabled ? "true" : undefined}
		role="group"
		aria-label="取色面板"
	>
		<div class="vlf-cp-presets" role="group" aria-label="预设色块">
			{#each presets as p (p)}
				<button
					type="button"
					class="vlf-cp-swatch"
					style={`background: ${p}`}
					aria-label={`选择颜色 ${p}`}
					aria-pressed={detail.hex.toUpperCase().startsWith(p.toUpperCase())}
					{disabled}
					onclick={() => selectPreset(p)}
				></button>
			{/each}
		</div>

		<div
			bind:this={svEl}
			class="vlf-cp-sv"
			style={`background-color: ${pureHex}`}
			tabindex={disabled ? -1 : 0}
			role="slider"
			aria-label="饱和度与明度"
			aria-valuenow={Math.round(hsv.s)}
			aria-valuetext={`饱和度 ${Math.round(hsv.s)}%，明度 ${Math.round(hsv.v)}%`}
			onpointerdown={(e) =>
				startDrag(svEl, e, (rx, ry, done) =>
					emitColor({ ...hsv, s: rx * 100, v: (1 - ry) * 100 }, alpha, done)
				)
			}
			onkeydown={onSvKeyDown}
		>
			<span
				class="vlf-cp-thumb"
				style={`left: ${hsv.s}%; top: ${100 - hsv.v}%; background: ${previewCss}`}
			></span>
		</div>

		<div class="vlf-cp-sliders">
			<div
				bind:this={hueEl}
				class="vlf-cp-track vlf-cp-hue"
				tabindex={disabled ? -1 : 0}
				role="slider"
				aria-label="色相"
				aria-valuemin={0}
				aria-valuemax={360}
				aria-valuenow={Math.round(hsv.h)}
				onpointerdown={(e) =>
					startDrag(hueEl, e, (rx, _ry, done) =>
						emitColor({ ...hsv, h: Math.round(rx * 360) }, alpha, done)
					)
				}
				onkeydown={(e) => onSliderKeyDown("hue", e)}
			>
				<span class="vlf-cp-slider-thumb" style={`left: ${(hsv.h / 360) * 100}%`}></span>
			</div>

			{#if showAlpha}
				<div
					bind:this={alphaEl}
					class="vlf-cp-track vlf-cp-alpha"
					tabindex={disabled ? -1 : 0}
					role="slider"
					aria-label="透明度"
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={alpha}
					onpointerdown={(e) =>
						startDrag(alphaEl, e, (rx, _ry, done) => emitColor(hsv, Math.round(rx * 100), done))
					}
					onkeydown={(e) => onSliderKeyDown("alpha", e)}
				>
					<span
						class="vlf-cp-alpha-grad"
						style={`background: linear-gradient(to right, rgba(${rgb.r},${rgb.g},${rgb.b},0), rgb(${rgb.r},${rgb.g},${rgb.b}))`}
					></span>
					<span class="vlf-cp-slider-thumb" style={`left: ${alpha}%`}></span>
				</div>
			{/if}
		</div>

		<div class="vlf-cp-footer">
			<select class="vlf-cp-format" aria-label="颜色格式" {disabled} bind:value={format}>
				<option value="HEX">HEX</option>
				<option value="RGB">RGB</option>
				<option value="HSL">HSL</option>
				<option value="OKLCH">OKLCH</option>
			</select>
			<ValarInput
				class="vlf-cp-readout"
				aria-label="颜色值"
				{disabled}
				bind:value={
					() => draft ?? formatted,
					(next) => (draft = String(next ?? ""))
				}
				onfocus={() => (draft = formatted)}
				onblur={commitDraft}
				onkeydown={(e) => {
					if (e.key === "Enter") commitDraft();
					if (e.key === "Escape") draft = null;
				}}
			/>
			{#if showCopy}
				<button
					type="button"
					class="vlf-icon-btn"
					aria-label={copied ? "已复制" : "复制颜色"}
					{disabled}
					onclick={handleCopy}
				>
					{copied ? "✓" : "⎘"}
				</button>
			{/if}
			{#if showEyedropper}
				<button
					type="button"
					class="vlf-icon-btn"
					aria-label="屏幕吸管"
					{disabled}
					onclick={handleEyedropper}
				>
					◎
				</button>
			{/if}
		</div>
	</div>
{/snippet}

<div bind:this={rootEl} class="vlf-stage" style="align-items: center">
	<input type="hidden" {name} value={detail.hex} {disabled} />
	{#if variant === "popover"}
		<div class="vlf-anchor" style="max-width: 268px">
			<Popover bind:open>
				<PopoverTrigger {disabled}>
					{#snippet child({ props })}
						<button
							{...props}
							{id}
							type="button"
							class="vlf-trigger"
							aria-haspopup="dialog"
							{disabled}
						>
							<span class="vlf-option-row">
								<span class="vlf-cp-chip" style={`background: ${previewCss}`}></span>
								<span>{detail.hex}</span>
							</span>
							<span class="vlf-chevron" data-open={open ? "true" : "false"}>▾</span>
						</button>
					{/snippet}
				</PopoverTrigger>
				<PopoverContent side="bottom" align="start" sideOffset={4} class="vlf-popup vlf-cp-popover">
					{@render panel()}
				</PopoverContent>
			</Popover>
		</div>
	{:else}
		{@render panel()}
	{/if}
</div>
