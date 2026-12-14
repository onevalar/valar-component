import { Label } from "@valar/react-ui/label";
import { RadioGroup, RadioGroupItem } from "@valar/react-ui/radio-group";
import { Slider } from "@valar/react-ui/slider";
import {
	useCallback,
	useId,
	useLayoutEffect,
	useRef,
	useState,
	type CSSProperties,
	type KeyboardEvent,
} from "react";
import {
	buildCheckboxSections,
	formatSliderValue,
	getOrderedCheckboxValues,
	getValidRadioSelection,
	isRtlDocument,
	ratingKey,
	sliderValueToPercent,
	snapSliderRange,
	snapSliderValue,
	type CheckboxGroupOption,
	type RadioOption,
	type SliderMark,
} from "../../../groups/controls/data";

const STAR_POINTS =
	"9 1.75 11.24 6.289 16.25 7.017 12.625 10.551 13.481 15.54 9 13.185 4.519 15.54 5.375 10.551 1.75 7.017 6.76 6.289 9 1.75";

export interface IconiqCheckboxGroupProps {
	options: CheckboxGroupOption[];
	value?: string[];
	defaultValue?: string[];
	onChange?: (value: string[]) => void;
	maxVisible?: number;
	name?: string;
	showMoreLabel?: string;
	showLessLabel?: string;
}

export function IconiqCheckboxGroup({
	options,
	value,
	defaultValue = [],
	onChange,
	maxVisible,
	name,
	showMoreLabel = "展开更多",
	showLessLabel = "收起",
}: IconiqCheckboxGroupProps) {
	const autoId = useId();
	const [internal, setInternal] = useState<string[]>(defaultValue);
	const [expanded, setExpanded] = useState(false);
	const isControlled = value !== undefined;
	const selected = isControlled ? value : internal;

	const canCollapse =
		typeof maxVisible === "number" && maxVisible > 0 && options.length > maxVisible;
	const forcedExpanded =
		canCollapse &&
		!expanded &&
		options.slice(maxVisible).some((opt) => selected.includes(opt.value));
	const isExpanded = expanded || forcedExpanded;
	const visibleOptions =
		canCollapse && !isExpanded ? options.slice(0, maxVisible) : options;
	const hiddenCount = canCollapse ? options.length - visibleOptions.length : 0;
	const sections = buildCheckboxSections(visibleOptions);

	const toggle = (option: CheckboxGroupOption) => {
		if (option.disabled) return;
		const nextRaw = selected.includes(option.value)
			? selected.filter((v) => v !== option.value)
			: [...selected, option.value];
		const next = getOrderedCheckboxValues(options, nextRaw);
		if (!isControlled) setInternal(next);
		onChange?.(next);
	};

	if (options.length === 0) {
		return <p className="vc-empty">暂无可选项</p>;
	}

	return (
		<div className="vc-cbg" role="group" aria-label="多选项列表">
			{sections.map((section, sectionIdx) => {
				const headingId = section.label ? `${autoId}-sec-${sectionIdx}` : undefined;
				return (
					<div
						className="vc-cbg-section"
						key={section.key}
						role={headingId ? "group" : undefined}
						aria-labelledby={headingId}
					>
						{section.label ? (
							<p id={headingId} className="vc-cbg-heading">
								{section.label}
							</p>
						) : null}
						{section.options.map((option) => {
							const checked = selected.includes(option.value);
							const labelId = `${autoId}-lbl-${option.value}`;
							const descId = option.description ? `${autoId}-desc-${option.value}` : undefined;
							const reasonId =
								option.disabled && option.disabledReason
									? `${autoId}-rsn-${option.value}`
									: undefined;
							const describedBy = [descId, reasonId].filter(Boolean).join(" ") || undefined;
							return (
								<button
									key={option.value}
									type="button"
									role="checkbox"
									aria-checked={checked}
									aria-labelledby={labelId}
									aria-describedby={describedBy}
									disabled={option.disabled}
									className="vc-cbg-row"
									onClick={() => toggle(option)}
								>
									<span className="vc-cbg-indicator" aria-hidden="true">
										<svg className="vc-cbg-tick" viewBox="0 0 24 24">
											<path d="M5 12.5l4.5 4.5L19 7.5" />
										</svg>
									</span>
									<span className="vc-cbg-copy">
										<span id={labelId} className="vc-cbg-label">
											{option.label}
										</span>
										{option.description ? (
											<span id={descId} className="vc-cbg-desc">
												{option.description}
											</span>
										) : null}
										{option.disabled && option.disabledReason ? (
											<span id={reasonId} className="vc-cbg-reason">
												{option.disabledReason}
											</span>
										) : null}
									</span>
								</button>
							);
						})}
					</div>
				);
			})}
			{name
				? selected.map((val) => <input key={val} type="hidden" name={name} value={val} />)
				: null}
			{canCollapse && !forcedExpanded ? (
				<button
					type="button"
					className="vc-cbg-more"
					aria-expanded={expanded}
					onClick={() => setExpanded((prev) => !prev)}
				>
					{expanded ? showLessLabel : `${showMoreLabel} (${hiddenCount})`}
				</button>
			) : null}
		</div>
	);
}

export interface IconiqRadioGroupProps {
	options: RadioOption[];
	value?: string;
	defaultValue?: string;
	name?: string;
	ariaLabel?: string;
	onChange?: (value: string) => void;
}

export function IconiqRadioGroup({
	options,
	value,
	defaultValue,
	name,
	ariaLabel = "单选组",
	onChange,
}: IconiqRadioGroupProps) {
	const autoId = useId();
	const isControlled = value !== undefined;
	const [internal, setInternal] = useState<string | undefined>(() =>
		getValidRadioSelection(options, defaultValue),
	);
	const selected = isControlled ? value : internal;

	const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
	const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const [pill, setPill] = useState({ top: 0, height: 0, visible: false });

	useLayoutEffect(() => {
		const idx = options.findIndex((o) => o.value === selected);
		const el = idx >= 0 ? itemRefs.current[idx] : null;
		const sync = () => {
			if (el) setPill({ top: el.offsetTop, height: el.offsetHeight, visible: true });
			else setPill((p) => ({ ...p, visible: false }));
		};
		sync();
		if (!el || typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(sync);
		ro.observe(el);
		return () => ro.disconnect();
	}, [options, selected]);

	const select = useCallback(
		(next: string) => {
			if (!next || next === selected) return;
			if (!isControlled) setInternal(next);
			onChange?.(next);
		},
		[isControlled, onChange, selected],
	);

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (options.length === 0) return;
		if (event.key === "Home") {
			event.preventDefault();
			radioRefs.current[0]?.focus();
			select(options[0].value);
		} else if (event.key === "End") {
			event.preventDefault();
			const last = options.length - 1;
			radioRefs.current[last]?.focus();
			select(options[last].value);
		}
	};

	if (options.length === 0) {
		return <p className="vc-empty">暂无可选项</p>;
	}

	return (
		<RadioGroup
			className="vc-rg"
			aria-label={ariaLabel}
			name={name}
			value={selected}
			onValueChange={select}
		>
			<div
				className="vc-rg-pill"
				aria-hidden="true"
				style={{
					transform: `translateY(${pill.top}px)`,
					height: `${pill.height}px`,
					opacity: pill.visible ? 1 : 0,
				}}
			/>
			{options.map((option, index) => {
				const isSelected = option.value === selected;
				const itemId = `${autoId}-rg-${option.value}`;
				const descId = option.description ? `${autoId}-desc-${option.value}` : undefined;
				return (
					<div
						key={option.value}
						ref={(el) => {
							itemRefs.current[index] = el;
						}}
						className="vc-rg-item"
						data-selected={isSelected ? "true" : "false"}
						onClick={() => {
							radioRefs.current[index]?.focus();
							select(option.value);
						}}
					>
						<RadioGroupItem
							id={itemId}
							ref={(el) => {
								radioRefs.current[index] = el;
							}}
							value={option.value}
							aria-describedby={descId}
							onKeyDown={handleKeyDown}
						/>
						<div className="vc-rg-copy">
							<Label htmlFor={itemId} className="vc-rg-label">
								{option.label}
							</Label>
							{option.description ? (
								<span id={descId} className="vc-rg-desc">
									{option.description}
								</span>
							) : null}
						</div>
					</div>
				);
			})}
		</RadioGroup>
	);
}

export interface IconiqSliderProps {
	value?: number | [number, number];
	defaultValue?: number | [number, number];
	min?: number;
	max?: number;
	step?: number;
	range?: boolean;
	label?: string;
	showValue?: boolean;
	formatValue?: (n: number) => string;
	marks?: SliderMark[];
	marksInteractive?: boolean;
	disabled?: boolean;
	readOnly?: boolean;
	invalid?: boolean;
	description?: string;
	errorMessage?: string;
	name?: string;
	onChange?: (value: number | [number, number]) => void;
	onValueCommit?: (value: number | [number, number]) => void;
}

export function IconiqSlider({
	value,
	defaultValue,
	min = 0,
	max = 100,
	step = 1,
	range = false,
	label,
	showValue = true,
	formatValue,
	marks = [],
	marksInteractive = true,
	disabled = false,
	readOnly = false,
	invalid = false,
	description,
	errorMessage,
	name,
	onChange,
	onValueCommit,
}: IconiqSliderProps) {
	const autoId = useId();
	const isControlled = value !== undefined;
	const [internal, setInternal] = useState<number | [number, number]>(() => {
		if (range) {
			const init = Array.isArray(defaultValue) ? defaultValue : ([25, 75] as [number, number]);
			return snapSliderRange(init, min, max, step);
		}
		const init = typeof defaultValue === "number" ? defaultValue : 50;
		return snapSliderValue(init, min, max, step);
	});

	const current: number | [number, number] = isControlled ? value : internal;
	const isRtl = isRtlDocument();
	const dir = isRtl ? "rtl" : "ltr";
	const blocked = disabled || readOnly;

	const commitChange = useCallback(
		(next: number | [number, number], commit = false) => {
			if (!isControlled) setInternal(next);
			onChange?.(next);
			if (commit) onValueCommit?.(next);
		},
		[isControlled, onChange, onValueCommit],
	);

	const handleSingleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
		if (!isRtl || blocked || typeof current !== "number") return;
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
		event.preventDefault();
		const delta = event.shiftKey ? step * 2 : step;
		const next = snapSliderValue(
			current + (event.key === "ArrowLeft" ? delta : -delta),
			min,
			max,
			step,
		);
		if (next !== current) commitChange(next, true);
	};

	const handleMarkClick = (markVal: number) => {
		if (blocked || !marksInteractive) return;
		const snapped = snapSliderValue(markVal, min, max, step);
		if (range && Array.isArray(current)) {
			const chosen: 0 | 1 =
				Math.abs(snapped - current[0]) <= Math.abs(snapped - current[1]) ? 0 : 1;
			const nextTuple: [number, number] =
				chosen === 0
					? [Math.min(snapped, current[1]), current[1]]
					: [current[0], Math.max(snapped, current[0])];
			commitChange(nextTuple, true);
		} else {
			commitChange(snapped, true);
		}
	};

	const displayText = formatSliderValue(current, range, 0, formatValue);
	const labelId = label ? `${autoId}-label` : undefined;
	const descId = description ? `${autoId}-desc` : undefined;
	const errId = errorMessage ? `${autoId}-err` : undefined;
	const describedBy = [descId, errId].filter(Boolean).join(" ") || undefined;
	const showInvalid = invalid || Boolean(errorMessage);

	return (
		<div className="vc-slider">
			{label || showValue ? (
				<div className="vc-slider-head">
					{label ? (
						<span id={labelId} className="vc-slider-label">
							{label}
						</span>
					) : null}
					{showValue ? <span className="vc-slider-value">{displayText}</span> : null}
				</div>
			) : null}
			<div className="vc-slider-fx" data-invalid={showInvalid ? "true" : undefined}>
				{range ? (
					<Slider
						type="multiple"
						min={min}
						max={max}
						step={step}
						dir={dir}
						disabled={blocked}
						value={Array.isArray(current) ? current : [min, max]}
						aria-labelledby={labelId}
						aria-label={label ? undefined : "滑块"}
						aria-describedby={describedBy}
						aria-invalid={showInvalid || undefined}
						aria-valuetext={displayText}
						thumbLabels={label ? [`${label}下限`, `${label}上限`] : ["下限", "上限"]}
						onValueChange={(next) => {
							if (blocked) return;
							const tuple: [number, number] = [next[0] ?? min, next[1] ?? max];
							commitChange(tuple);
						}}
						onValueCommit={(next) => {
							const tuple: [number, number] = [next[0] ?? min, next[1] ?? max];
							onValueCommit?.(tuple);
						}}
					/>
				) : (
					<Slider
						type="single"
						min={min}
						max={max}
						step={step}
						dir={dir}
						disabled={blocked}
						value={typeof current === "number" ? current : min}
						aria-labelledby={labelId}
						aria-label={label ? undefined : "滑块"}
						aria-describedby={describedBy}
						aria-invalid={showInvalid || undefined}
						aria-valuetext={displayText}
						onKeyDown={handleSingleKeyDown}
						onValueChange={(next) => {
							if (blocked) return;
							commitChange(next);
						}}
						onValueCommit={(next) => onValueCommit?.(next)}
					/>
				)}
			</div>
			{marks.length > 0 ? (
				<div className="vc-slider-marks">
					{marks.map((mark) => {
						const pct = sliderValueToPercent(mark.value, min, max);
						const pos = isRtl ? 100 - pct : pct;
						const edge = pos <= 2 ? "start" : pos >= 98 ? "end" : undefined;
						return (
							<button
								key={mark.value}
								type="button"
								className="vc-slider-mark"
								data-edge={edge}
								disabled={blocked || !marksInteractive}
								style={{ left: `${pos}%` }}
								onClick={() => handleMarkClick(mark.value)}
							>
								{mark.label ?? mark.value}
							</button>
						);
					})}
				</div>
			) : null}
			{name ? (
				range && Array.isArray(current) ? (
					<>
						<input type="hidden" name={`${name}[0]`} value={current[0]} disabled={disabled} />
						<input type="hidden" name={`${name}[1]`} value={current[1]} disabled={disabled} />
					</>
				) : (
					<input type="hidden" name={name} value={current as number} disabled={disabled} />
				)
			) : null}
			{description ? (
				<p id={descId} className="vc-slider-desc">
					{description}
				</p>
			) : null}
			{errorMessage ? (
				<p id={errId} className="vc-slider-error" role="alert">
					{errorMessage}
				</p>
			) : null}
		</div>
	);
}

export interface IconiqRatingProps {
	value?: number;
	defaultValue?: number;
	max?: number;
	readOnly?: boolean;
	name?: string;
	onValueChange?: (value: number) => void;
}

export function IconiqRating({
	value,
	defaultValue = 0,
	max = 5,
	readOnly = false,
	name,
	onValueChange,
}: IconiqRatingProps) {
	const isControlled = value !== undefined;
	const [internal, setInternal] = useState(defaultValue);
	const [hoverValue, setHoverValue] = useState<number | null>(null);
	const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const current = isControlled ? value : internal;

	function update(next: number) {
		if (readOnly) return;
		setHoverValue(null);
		if (next === current) return;
		if (!isControlled) setInternal(next);
		onValueChange?.(next);
	}

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, star: number) => {
		const next = ratingKey(event, star, max);
		if (next === undefined) return;
		event.preventDefault();
		btnRefs.current[next === 0 ? 0 : next - 1]?.focus();
		update(next);
	};

	const preview = hoverValue ?? current;

	return (
		<div
			className="vc-rating"
			role="radiogroup"
			aria-label="星级评分"
			aria-readonly={readOnly || undefined}
			data-readonly={readOnly ? "true" : undefined}
			onMouseLeave={() => setHoverValue(null)}
		>
			{Array.from({ length: max }, (_, index) => {
				const star = index + 1;
				const isActive = index < preview;
				const isChecked = current === star;
				const tabIndex = readOnly
					? -1
					: isChecked || (current === 0 && index === 0)
						? 0
						: -1;
				return (
					<button
						key={star}
						ref={(el) => {
							btnRefs.current[index] = el;
						}}
						type="button"
						role="radio"
						aria-checked={isChecked}
						aria-label={`评分 ${star} 星`}
						data-active={isActive ? "true" : "false"}
						disabled={readOnly}
						tabIndex={tabIndex}
						className="vc-rating-btn"
						onClick={() => update(isChecked ? 0 : star)}
						onMouseEnter={() => {
							if (!readOnly) setHoverValue(star);
						}}
						onFocus={() => setHoverValue(null)}
						onKeyDown={(event) => handleKeyDown(event, star)}
					>
						<span
							className="vc-rating-icon"
							style={{ "--vc-stagger": `${index * 25}ms` } as CSSProperties}
						>
							<svg className="vc-rating-svg" viewBox="0 0 18 18" aria-hidden="true">
								<polygon points={STAR_POINTS} />
							</svg>
						</span>
					</button>
				);
			})}
			{name ? <input type="hidden" name={name} value={current} disabled={readOnly} /> : null}
		</div>
	);
}
