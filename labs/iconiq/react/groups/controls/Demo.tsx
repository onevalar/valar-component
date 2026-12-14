import { Checkbox, CheckboxGroup } from "@valar/react-ui/checkbox";
import { Label } from "@valar/react-ui/label";
import { RadioGroup, RadioGroupItem } from "@valar/react-ui/radio-group";
import { Slider } from "@valar/react-ui/slider";
import { Switch } from "@valar/react-ui/switch";
import { Toggle } from "@valar/react-ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@valar/react-ui/toggle-group";
import { useState } from "react";
import {
	IconiqCheckboxGroup,
	IconiqRadioGroup,
	IconiqRating,
	IconiqSlider,
} from "./Controls";
import { demo, disabled, empty, log, reference } from "../../../fixture";
import {
	caseName,
	checkboxGroupDefaultValue,
	checkboxGroupOptions,
	checkboxLabel,
	isReducedMotion,
	radioOptions,
	ratingDefaultValue,
	ratingMax,
	sliderMarks,
	switchLabel,
	toggleGroupOptions,
} from "../../../groups/controls/data";
import "../../../groups/controls/controls.css";

export default function ControlsReactDemo() {
	const [checked, setChecked] = useState(caseName === "checked");
	const [groupValue, setGroupValue] = useState<string[]>(checkboxGroupDefaultValue);
	const [radioValue, setRadioValue] = useState(
		caseName === "second" ? radioOptions[1].value : radioOptions[0].value,
	);
	const [switchValue, setSwitchValue] = useState(false);
	const [togglePressed, setTogglePressed] = useState(false);
	const [toggleSheen, setToggleSheen] = useState<0 | 1 | 2>(0);
	const [toggleGroupMulti, setToggleGroupMulti] = useState<string[]>(["bold"]);
	const [toggleGroupSingle, setToggleGroupSingle] = useState<string>("bold");
	const [toggleGroupSheens, setToggleGroupSheens] = useState<Record<string, 1 | 2>>({});
	const [sliderSingle, setSliderSingle] = useState<number>(40);
	const [sliderRange, setSliderRange] = useState<[number, number]>([25, 75]);
	const [ratingValue, setRatingValue] = useState(ratingDefaultValue);

	const pulseItemSheen = (itemValue: string) => {
		if (disabled || isReducedMotion()) return;
		setToggleGroupSheens((prev) => ({
			...prev,
			[itemValue]: prev[itemValue] === 1 ? 2 : 1,
		}));
	};

	if (demo === "checkbox") {
		const id = reference ? "ref-checkbox" : "valar-checkbox";
		return (
			<div className="vc-stage">
				<div
					className={reference ? "vc-ref-row" : "vc-ref-row vc-checkbox-fx"}
					data-checked={reference ? undefined : checked ? "true" : "false"}
				>
					<Checkbox
						id={id}
						checked={checked}
						onCheckedChange={(next) => {
							const b = Boolean(next);
							setChecked(b);
							log("change", b);
						}}
					/>
					<Label htmlFor={id}>{checkboxLabel}</Label>
				</div>
			</div>
		);
	}

	if (demo === "checkbox-group") {
		const options = empty ? [] : checkboxGroupOptions;
		if (reference) {
			return (
				<div className="vc-stage vc-stage--stretch">
					{options.length === 0 ? (
						<p className="vc-empty">暂无可选项</p>
					) : (
						<CheckboxGroup
							className="vc-ref-stack"
							value={groupValue}
							onValueChange={(next) => {
								setGroupValue(next);
								log("change", next);
							}}
						>
							{options.map((opt) => (
								<div className="vc-ref-item" key={opt.value}>
									<Checkbox id={`ref-cbg-${opt.value}`} value={opt.value} disabled={opt.disabled} />
									<div className="vc-ref-meta">
										<Label htmlFor={`ref-cbg-${opt.value}`}>{opt.label}</Label>
										{opt.description ? (
											<span className="vc-ref-desc">{opt.description}</span>
										) : null}
									</div>
								</div>
							))}
						</CheckboxGroup>
					)}
				</div>
			);
		}
		return (
			<div className="vc-stage vc-stage--stretch">
				<IconiqCheckboxGroup
					options={options}
					value={groupValue}
					maxVisible={caseName === "collapsed" ? 3 : undefined}
					onChange={(next) => {
						setGroupValue(next);
						log("change", next);
					}}
				/>
			</div>
		);
	}

	if (demo === "radiogroup") {
		const options = empty ? [] : radioOptions;
		if (reference) {
			return (
				<div className="vc-stage vc-stage--stretch">
					{options.length === 0 ? (
						<p className="vc-empty">暂无可选项</p>
					) : (
						<RadioGroup
							className="vc-ref-stack"
							value={radioValue}
							onValueChange={(next) => {
								setRadioValue(next);
								log("change", next);
							}}
						>
							{options.map((opt) => (
								<div className="vc-ref-item" key={opt.value}>
									<RadioGroupItem id={`ref-rg-${opt.value}`} value={opt.value} />
									<div className="vc-ref-meta">
										<Label htmlFor={`ref-rg-${opt.value}`}>{opt.label}</Label>
										{opt.description ? (
											<span className="vc-ref-desc">{opt.description}</span>
										) : null}
									</div>
								</div>
							))}
						</RadioGroup>
					)}
				</div>
			);
		}
		return (
			<div className="vc-stage vc-stage--stretch">
				<IconiqRadioGroup
					ariaLabel="同步方式"
					options={options}
					value={radioValue}
					name="sync-mode"
					onChange={(next) => {
						setRadioValue(next);
						log("change", next);
					}}
				/>
			</div>
		);
	}

	if (demo === "switch") {
		return (
			<div className="vc-stage">
				<div className={reference ? "vc-ref-row" : "vc-ref-row vc-press"}>
					{caseName === "left" ? <Label htmlFor="ref-switch">{switchLabel}</Label> : null}
					<Switch
						id="ref-switch"
						checked={switchValue}
						disabled={disabled}
						onCheckedChange={(next) => {
							setSwitchValue(next);
							log("change", next);
						}}
					/>
					{caseName !== "left" ? <Label htmlFor="ref-switch">{switchLabel}</Label> : null}
				</div>
			</div>
		);
	}

	if (demo === "toggle") {
		if (reference) {
			return (
				<div className="vc-stage">
					<Toggle
						aria-label="加粗"
						variant={caseName === "outline" ? "outline" : "default"}
						disabled={disabled}
						pressed={togglePressed}
						onPressedChange={(next) => {
							setTogglePressed(next);
							log("change", next);
						}}
					>
						<span>B</span>
						<span>加粗</span>
					</Toggle>
				</div>
			);
		}
		return (
			<div className="vc-stage">
				<Toggle
					aria-label="加粗"
					variant={caseName === "outline" ? "outline" : "default"}
					disabled={disabled}
					className="vc-toggle-fx"
					data-sheen={toggleSheen || undefined}
					pressed={togglePressed}
					onPressedChange={(next) => {
						setTogglePressed(next);
						if (!isReducedMotion()) setToggleSheen((prev) => (prev === 1 ? 2 : 1));
						log("change", next);
					}}
				>
					<span className="vc-toggle-sheen" aria-hidden="true" />
					<span className="vc-toggle-content">
						<span>B</span>
						<span>加粗</span>
					</span>
				</Toggle>
			</div>
		);
	}

	if (demo === "togglegroup") {
		const isSingle = caseName === "single";
		const isVertical = caseName === "vertical";
		return (
			<div className="vc-stage">
				{isSingle ? (
					<ToggleGroup
						type="single"
						aria-label={reference ? undefined : "文字样式"}
						variant="outline"
						spacing={0}
						orientation={isVertical ? "vertical" : "horizontal"}
						disabled={disabled}
						value={toggleGroupSingle}
						onValueChange={(next) => {
							setToggleGroupSingle(next);
							log("change", next ? [next] : []);
						}}
					>
						{toggleGroupOptions.map((opt) =>
							reference ? (
								<ToggleGroupItem key={opt.value} value={opt.value} aria-label={opt.label}>
									{opt.short}
								</ToggleGroupItem>
							) : (
								<ToggleGroupItem
									key={opt.value}
									value={opt.value}
									aria-label={opt.label}
									className="vc-toggle-fx"
									data-sheen={toggleGroupSheens[opt.value]}
									onClick={() => pulseItemSheen(opt.value)}
								>
									<span className="vc-toggle-sheen" aria-hidden="true" />
									<span className="vc-toggle-content">{opt.short}</span>
								</ToggleGroupItem>
							),
						)}
					</ToggleGroup>
				) : (
					<ToggleGroup
						type="multiple"
						aria-label={reference ? undefined : "文字样式"}
						variant="outline"
						spacing={0}
						orientation={isVertical ? "vertical" : "horizontal"}
						disabled={disabled}
						value={toggleGroupMulti}
						onValueChange={(next) => {
							setToggleGroupMulti(next);
							log("change", next);
						}}
					>
						{toggleGroupOptions.map((opt) =>
							reference ? (
								<ToggleGroupItem key={opt.value} value={opt.value} aria-label={opt.label}>
									{opt.short}
								</ToggleGroupItem>
							) : (
								<ToggleGroupItem
									key={opt.value}
									value={opt.value}
									aria-label={opt.label}
									className="vc-toggle-fx"
									data-sheen={toggleGroupSheens[opt.value]}
									onClick={() => pulseItemSheen(opt.value)}
								>
									<span className="vc-toggle-sheen" aria-hidden="true" />
									<span className="vc-toggle-content">{opt.short}</span>
								</ToggleGroupItem>
							),
						)}
					</ToggleGroup>
				)}
			</div>
		);
	}

	if (demo === "slider") {
		const isRange = caseName === "range";
		const isInvalid = caseName === "invalid";
		if (reference) {
			return (
				<div className="vc-stage vc-stage--stretch">
					<div className="vc-ref-slider-wrap">
						<div className="vc-ref-slider-head">
							<span>{isRange ? "预算区间" : "输出音量"}</span>
							<span>
								{isRange ? `${sliderRange[0]}% – ${sliderRange[1]}%` : `${sliderSingle}%`}
							</span>
						</div>
						{isRange ? (
							<Slider
								type="multiple"
								min={0}
								max={100}
								step={5}
								disabled={disabled}
								value={sliderRange}
								onValueChange={(next) => {
									const tuple: [number, number] = [next[0] ?? 0, next[1] ?? 100];
									setSliderRange(tuple);
									log("change", tuple);
								}}
								onValueCommit={(next) => log("commit", next)}
							/>
						) : (
							<Slider
								type="single"
								min={0}
								max={100}
								step={5}
								disabled={disabled}
								value={sliderSingle}
								onValueChange={(next) => {
									setSliderSingle(next);
									log("change", next);
								}}
								onValueCommit={(next) => log("commit", next)}
							/>
						)}
					</div>
				</div>
			);
		}
		return (
			<div className="vc-stage vc-stage--stretch">
				<IconiqSlider
					label={isRange ? "预算区间" : "输出音量"}
					min={0}
					max={100}
					step={5}
					range={isRange}
					value={isRange ? sliderRange : sliderSingle}
					showValue
					formatValue={(n) => `${n}%`}
					marks={sliderMarks}
					marksInteractive
					disabled={disabled}
					invalid={isInvalid}
					name={isRange ? "budget" : "volume"}
					description={isInvalid ? undefined : "支持拖动、点击刻度与键盘方向键"}
					errorMessage={isInvalid ? "音量低于推荐阈值" : undefined}
					onChange={(next) => {
						if (isRange && Array.isArray(next)) setSliderRange(next);
						else if (typeof next === "number") setSliderSingle(next);
						log("change", next);
					}}
					onValueCommit={(next) => log("commit", next)}
				/>
			</div>
		);
	}

	if (reference) {
		return (
			<div className="vc-stage">
				<RadioGroup
					className="vc-ref-row"
					disabled={caseName === "readonly"}
					value={String(ratingValue)}
					onValueChange={(next) => {
						const num = Number(next);
						setRatingValue(num);
						log("change", num);
					}}
				>
					{Array.from({ length: ratingMax }, (_, i) => {
						const star = String(i + 1);
						return (
							<div className="vc-ref-row" key={star}>
								<RadioGroupItem id={`ref-rate-${star}`} value={star} />
								<Label htmlFor={`ref-rate-${star}`}>{star}★</Label>
							</div>
						);
					})}
				</RadioGroup>
				<p className="vc-rating-caption">
					当前评分：{ratingValue} / {ratingMax}
				</p>
			</div>
		);
	}

	return (
		<div className="vc-stage">
			<IconiqRating
				value={ratingValue}
				max={ratingMax}
				readOnly={caseName === "readonly"}
				onValueChange={(next) => {
					setRatingValue(next);
					log("change", next);
				}}
			/>
			<p className="vc-rating-caption">
				当前评分：{ratingValue} / {ratingMax}
			</p>
		</div>
	);
}
