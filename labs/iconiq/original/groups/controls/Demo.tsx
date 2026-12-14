import { useState, type CSSProperties } from "react";
import { Checkbox } from "../../registry/checkbox";
import { CheckboxGroup } from "../../registry/checkbox-group";
import { RadioGroup } from "../../registry/radiogroup";
import { Switch } from "../../registry/switch";
import { Toggle } from "../../registry/b-toggle";
import { ToggleGroup, ToggleGroupItem } from "../../registry/b-togglegroup";
import { Slider } from "../../registry/slider";
import { Rating, RatingButton } from "../../registry/rating";
import { demo, disabled, empty, log } from "../../../fixture";
import {
	caseName,
	checkboxGroupDefaultValue,
	checkboxGroupOptions,
	checkboxLabel,
	radioOptions,
	ratingDefaultValue,
	ratingMax,
	sliderMarks,
	switchLabel,
	toggleGroupOptions,
} from "../../../groups/controls/data";
import "../../../groups/controls/controls.css";

const ratingThemeVars = {
	"--ic-primary": "var(--primary)",
	"--ic-border": "var(--border)",
	"--ic-ring": "var(--ring)",
	"--ic-card": "var(--card)",
} as CSSProperties;

export default function ControlsOriginalDemo() {
	const [checked, setChecked] = useState(caseName === "checked");
	const [groupValue, setGroupValue] = useState<string[]>(checkboxGroupDefaultValue);
	const [radioValue, setRadioValue] = useState(
		caseName === "second" ? radioOptions[1].value : radioOptions[0].value,
	);
	const [switchValue, setSwitchValue] = useState(false);
	const [togglePressed, setTogglePressed] = useState(false);
	const [toggleGroupValue, setToggleGroupValue] = useState<string[]>(["bold"]);
	const [sliderSingle, setSliderSingle] = useState<number>(40);
	const [sliderRange, setSliderRange] = useState<[number, number]>([25, 75]);
	const [ratingValue, setRatingValue] = useState(ratingDefaultValue);

	if (demo === "checkbox") {
		return (
			<div className="vc-stage">
				<Checkbox
					id="orig-checkbox"
					checked={checked}
					label={checkboxLabel}
					onCheckedChange={(next) => {
						setChecked(next);
						log("change", next);
					}}
				/>
			</div>
		);
	}

	if (demo === "checkbox-group") {
		const options = empty ? [] : checkboxGroupOptions;
		return (
			<div className="vc-stage vc-stage--stretch">
				{options.length === 0 ? (
					<p className="vc-empty">暂无可选项</p>
				) : (
					<CheckboxGroup
						options={options}
						value={groupValue}
						maxVisible={caseName === "collapsed" ? 3 : undefined}
						showMoreLabel="展开更多"
						showLessLabel="收起"
						onChange={(next) => {
							setGroupValue(next);
							log("change", next);
						}}
					/>
				)}
			</div>
		);
	}

	if (demo === "radiogroup") {
		const options = empty ? [] : radioOptions;
		return (
			<div className="vc-stage vc-stage--stretch">
				{options.length === 0 ? (
					<p className="vc-empty">暂无可选项</p>
				) : (
					<RadioGroup
						aria-label="同步方式"
						options={options}
						value={radioValue}
						name="sync-mode"
						onChange={(next) => {
							setRadioValue(next);
							log("change", next);
						}}
					/>
				)}
			</div>
		);
	}

	if (demo === "switch") {
		return (
			<div className="vc-stage">
				<Switch
					checked={switchValue}
					disabled={disabled}
					label={switchLabel}
					labelSide={caseName === "left" ? "left" : "right"}
					onCheckedChange={(next) => {
						setSwitchValue(next);
						log("change", next);
					}}
				/>
			</div>
		);
	}

	if (demo === "toggle") {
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

	if (demo === "togglegroup") {
		const isSingle = caseName === "single";
		const isVertical = caseName === "vertical";
		return (
			<div className="vc-stage">
				<ToggleGroup
					aria-label="文字样式"
					multiple={!isSingle}
					orientation={isVertical ? "vertical" : "horizontal"}
					variant="outline"
					spacing={0}
					disabled={disabled}
					value={toggleGroupValue}
					onValueChange={(next) => {
						setToggleGroupValue(next as string[]);
						log("change", next);
					}}
				>
					{toggleGroupOptions.map((opt) => (
						<ToggleGroupItem key={opt.value} value={opt.value} aria-label={opt.label}>
							{opt.short}
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</div>
		);
	}

	if (demo === "slider") {
		const isRange = caseName === "range";
		const isInvalid = caseName === "invalid";
		return (
			<div className="vc-stage vc-stage--stretch">
				<Slider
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

	return (
		<div className="vc-stage" style={ratingThemeVars}>
			<Rating
				value={ratingValue}
				readOnly={caseName === "readonly"}
				size={22}
				onValueChange={(next) => {
					setRatingValue(next);
					log("change", next);
				}}
			>
				{Array.from({ length: ratingMax }, (_, i) => (
					<RatingButton key={i} />
				))}
			</Rating>
			<p className="vc-rating-caption">当前评分：{ratingValue} / {ratingMax}</p>
		</div>
	);
}
