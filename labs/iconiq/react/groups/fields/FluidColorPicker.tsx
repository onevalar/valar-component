import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Input as ValarInput } from "@valar/react-ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/react-ui/popover";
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

export interface FluidColorPickerProps {
	value?: string;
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
}

function parseToState(hex: string): { hsv: HsvColor; alpha: number } {
	const parsed = parseHex(hex) ?? { r: 59, g: 130, b: 246, alpha: 100 };
	return {
		hsv: rgbToHsv(parsed),
		alpha: parsed.alpha ?? 100,
	};
}

export function FluidColorPicker({
	value: controlledValue,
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
}: FluidColorPickerProps) {
	const id = useId();
	const rootRef = useRef<HTMLDivElement>(null);
	const svRef = useRef<HTMLDivElement>(null);
	const hueRef = useRef<HTMLDivElement>(null);
	const alphaRef = useRef<HTMLDivElement>(null);

	const init = parseToState(controlledValue ?? defaultValue);
	const [hsv, setHsv] = useState<HsvColor>(init.hsv);
	const [alpha, setAlpha] = useState<number>(init.alpha);
	const [format, setFormat] = useState<ColorFormat>("HEX");
	const [open, setOpen] = useState(false);
	const [copied, setCopied] = useState(false);
	const [draft, setDraft] = useState<string | null>(null);

	const rgb = useMemo(() => hsvToRgb(hsv), [hsv]);
	const detail = useMemo(
		() => buildColorDetail(rgb, showAlpha ? alpha : 100),
		[rgb, alpha, showAlpha]
	);
	const formatted = formatColorByMode(detail, format);
	const hueRgb = useMemo(() => hsvToRgb({ h: hsv.h, s: 100, v: 100 }), [hsv.h]);
	const pureHex = `rgb(${hueRgb.r}, ${hueRgb.g}, ${hueRgb.b})`;
	const previewCss = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(showAlpha ? alpha : 100) / 100})`;

	function emit(nextHsv: HsvColor, nextAlpha: number, commit: boolean) {
		const nextRgb = hsvToRgb(nextHsv);
		const nextDetail = buildColorDetail(nextRgb, showAlpha ? nextAlpha : 100);
		setHsv(nextHsv);
		setAlpha(showAlpha ? clamp(Math.round(nextAlpha), 0, 100) : 100);
		onChange?.(nextDetail.hex, nextDetail);
		if (commit) onValueCommit?.(nextDetail.hex, nextDetail);
	}

	function startDrag(
		ref: React.RefObject<HTMLDivElement | null>,
		onMove: (rx: number, ry: number, done: boolean) => void
	) {
		return (e: React.PointerEvent<HTMLDivElement>) => {
			if (disabled) return;
			e.preventDefault();
			const el = ref.current;
			if (!el) return;
			const calc = (clientX: number, clientY: number) => {
				const rect = el.getBoundingClientRect();
				const rx = clamp((clientX - rect.left) / Math.max(1, rect.width), 0, 1);
				const ry = clamp((clientY - rect.top) / Math.max(1, rect.height), 0, 1);
				return { rx, ry };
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
		};
	}

	function onSvKeyDown(e: KeyboardEvent<HTMLDivElement>) {
		if (disabled) return;
		const step = e.shiftKey ? 10 : 2;
		if (e.key === "ArrowRight") {
			e.preventDefault();
			emit({ ...hsv, s: clamp(hsv.s + step, 0, 100) }, alpha, true);
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			emit({ ...hsv, s: clamp(hsv.s - step, 0, 100) }, alpha, true);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			emit({ ...hsv, v: clamp(hsv.v + step, 0, 100) }, alpha, true);
		} else if (e.key === "ArrowDown") {
			e.preventDefault();
			emit({ ...hsv, v: clamp(hsv.v - step, 0, 100) }, alpha, true);
		}
	}

	function onSliderKeyDown(kind: "hue" | "alpha", e: KeyboardEvent<HTMLDivElement>) {
		if (disabled) return;
		if (e.key === "Home") {
			e.preventDefault();
			if (kind === "hue") emit({ ...hsv, h: 0 }, alpha, true);
			else emit(hsv, 0, true);
			return;
		}
		if (e.key === "End") {
			e.preventDefault();
			if (kind === "hue") emit({ ...hsv, h: 360 }, alpha, true);
			else emit(hsv, 100, true);
			return;
		}
		const delta = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
		if (!delta) return;
		e.preventDefault();
		if (kind === "hue") {
			emit({ ...hsv, h: clamp(hsv.h + delta * (e.shiftKey ? 15 : 5), 0, 360) }, alpha, true);
		} else {
			emit(hsv, clamp(alpha + delta * (e.shiftKey ? 10 : 2), 0, 100), true);
		}
	}

	function commitDraft() {
		if (draft === null) return;
		const parsed = parseHex(draft);
		setDraft(null);
		if (!parsed) return;
		emit(rgbToHsv(parsed), parsed.alpha ?? alpha, true);
	}

	async function handleCopy() {
		try {
			await navigator.clipboard?.writeText(formatted);
		} catch {
			// Clipboard API may be unavailable in headless frames; still reflect feedback
		}
		setCopied(true);
		setTimeout(() => setCopied(false), 1200);
	}

	async function handleEyedropper() {
		const EyeDropperCtor = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
		if (!EyeDropperCtor) {
			onEyedropperUnsupported?.();
			return;
		}
		try {
			const res = await new EyeDropperCtor().open();
			const parsed = parseHex(res.sRGBHex);
			if (parsed) emit(rgbToHsv(parsed), 100, true);
		} catch {
			// user canceled
		}
	}

	const panel = (
		<div className="vlf-cp-panel" data-disabled={disabled ? "true" : undefined} role="group" aria-label="取色面板">
			<div className="vlf-cp-presets" role="group" aria-label="预设色块">
				{presets.map((p) => {
					const active = detail.hex.toUpperCase().startsWith(p.toUpperCase());
					return (
						<button
							key={p}
							type="button"
							className="vlf-cp-swatch"
							style={{ background: p }}
							aria-label={`选择颜色 ${p}`}
							aria-pressed={active}
							disabled={disabled}
							onClick={() => {
								const parsed = parseHex(p);
								if (parsed) emit(rgbToHsv(parsed), parsed.alpha ?? 100, true);
							}}
						/>
					);
				})}
			</div>

			<div
				ref={svRef}
				className="vlf-cp-sv"
				style={{ backgroundColor: pureHex }}
				tabIndex={disabled ? -1 : 0}
				role="slider"
				aria-label="饱和度与明度"
				aria-valuetext={`饱和度 ${Math.round(hsv.s)}%，明度 ${Math.round(hsv.v)}%`}
				onPointerDown={startDrag(svRef, (rx, ry, done) =>
					emit({ ...hsv, s: rx * 100, v: (1 - ry) * 100 }, alpha, done)
				)}
				onKeyDown={onSvKeyDown}
			>
				<span
					className="vlf-cp-thumb"
					style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, background: previewCss }}
				/>
			</div>

			<div className="vlf-cp-sliders">
				<div
					ref={hueRef}
					className="vlf-cp-track vlf-cp-hue"
					tabIndex={disabled ? -1 : 0}
					role="slider"
					aria-label="色相"
					aria-valuemin={0}
					aria-valuemax={360}
					aria-valuenow={Math.round(hsv.h)}
					onPointerDown={startDrag(hueRef, (rx, _ry, done) =>
						emit({ ...hsv, h: Math.round(rx * 360) }, alpha, done)
					)}
					onKeyDown={(e) => onSliderKeyDown("hue", e)}
				>
					<span className="vlf-cp-slider-thumb" style={{ left: `${(hsv.h / 360) * 100}%` }} />
				</div>

				{showAlpha ? (
					<div
						ref={alphaRef}
						className="vlf-cp-track vlf-cp-alpha"
						tabIndex={disabled ? -1 : 0}
						role="slider"
						aria-label="透明度"
						aria-valuemin={0}
						aria-valuemax={100}
						aria-valuenow={alpha}
						onPointerDown={startDrag(alphaRef, (rx, _ry, done) =>
							emit(hsv, Math.round(rx * 100), done)
						)}
						onKeyDown={(e) => onSliderKeyDown("alpha", e)}
					>
						<span
							className="vlf-cp-alpha-grad"
							style={{
								background: `linear-gradient(to right, rgba(${rgb.r},${rgb.g},${rgb.b},0), rgb(${rgb.r},${rgb.g},${rgb.b}))`,
							}}
						/>
						<span className="vlf-cp-slider-thumb" style={{ left: `${alpha}%` }} />
					</div>
				) : null}
			</div>

			<div className="vlf-cp-footer">
				<select
					className="vlf-cp-format"
					aria-label="颜色格式"
					disabled={disabled}
					value={format}
					onChange={(e) => setFormat(e.target.value as ColorFormat)}
				>
					<option value="HEX">HEX</option>
					<option value="RGB">RGB</option>
					<option value="HSL">HSL</option>
					<option value="OKLCH">OKLCH</option>
				</select>
				<ValarInput
					className="vlf-cp-readout"
					aria-label="颜色值"
					disabled={disabled}
					value={draft ?? formatted}
					onFocus={() => setDraft(formatted)}
					onChange={(e) => setDraft(e.target.value)}
					onBlur={commitDraft}
					onKeyDown={(e) => {
						if (e.key === "Enter") commitDraft();
						if (e.key === "Escape") setDraft(null);
					}}
				/>
				{showCopy ? (
					<button
						type="button"
						className="vlf-icon-btn"
						aria-label={copied ? "已复制" : "复制颜色"}
						disabled={disabled}
						onClick={handleCopy}
					>
						{copied ? "✓" : "⎘"}
					</button>
				) : null}
				{showEyedropper ? (
					<button
						type="button"
						className="vlf-icon-btn"
						aria-label="屏幕吸管"
						disabled={disabled}
						onClick={handleEyedropper}
					>
						◎
					</button>
				) : null}
			</div>
		</div>
	);

	return (
		<div className="vlf-stage" style={{ alignItems: "center" }} ref={rootRef}>
			<input type="hidden" name={name} value={detail.hex} disabled={disabled} />
			{variant === "popover" ? (
				<div className="vlf-anchor" style={{ maxWidth: 268 }}>
					<Popover open={open} onOpenChange={(next) => !disabled && setOpen(next)}>
						<PopoverTrigger asChild disabled={disabled}>
							<button
								id={id}
								type="button"
								className="vlf-trigger"
								aria-haspopup="dialog"
								disabled={disabled}
							>
								<span className="vlf-option-row">
									<span className="vlf-cp-chip" style={{ background: previewCss }} />
									<span>{detail.hex}</span>
								</span>
								<span className="vlf-chevron" data-open={open ? "true" : "false"}>
									▾
								</span>
							</button>
						</PopoverTrigger>
						<PopoverContent
							side="bottom"
							align="start"
							sideOffset={4}
							className="vlf-popup vlf-cp-popover"
						>
							{panel}
						</PopoverContent>
					</Popover>
				</div>
			) : (
				panel
			)}
		</div>
	);
}
