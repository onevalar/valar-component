<script lang="ts">
	import { Checkbox, CheckboxGroup } from "@valar/svelte-ui/checkbox";
	import { Label } from "@valar/svelte-ui/label";
	import { RadioGroup, RadioGroupItem } from "@valar/svelte-ui/radio-group";
	import { Slider } from "@valar/svelte-ui/slider";
	import { Switch } from "@valar/svelte-ui/switch";
	import { Toggle } from "@valar/svelte-ui/toggle";
	import { ToggleGroup, ToggleGroupItem } from "@valar/svelte-ui/toggle-group";
	import IconiqCheckboxGroup from "./IconiqCheckboxGroup.svelte";
	import IconiqRadioGroup from "./IconiqRadioGroup.svelte";
	import IconiqRating from "./IconiqRating.svelte";
	import IconiqSlider from "./IconiqSlider.svelte";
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

	let checked = $state(caseName === "checked");
	let groupValue = $state<string[]>([...checkboxGroupDefaultValue]);
	let radioValue = $state(caseName === "second" ? radioOptions[1].value : radioOptions[0].value);
	let switchValue = $state(false);
	let togglePressed = $state(false);
	let toggleSheen = $state<0 | 1 | 2>(0);
	let toggleGroupMulti = $state<string[]>(["bold"]);
	let toggleGroupSingle = $state<string>("bold");
	let toggleGroupSheens = $state<Record<string, 1 | 2>>({});
	let sliderSingle = $state<number>(40);
	let sliderRange = $state<[number, number]>([25, 75]);
	let ratingValue = $state<number>(ratingDefaultValue);

	const cbgOpts = empty ? [] : checkboxGroupOptions;
	const rgOpts = empty ? [] : radioOptions;
	const isSingleToggle = caseName === "single";
	const isVerticalToggle = caseName === "vertical";
	const isRangeSlider = caseName === "range";
	const isInvalidSlider = caseName === "invalid";
	const isReadonlyRating = caseName === "readonly";

	function pulseItemSheen(itemValue: string) {
		if (disabled || isReducedMotion()) return;
		toggleGroupSheens = {
			...toggleGroupSheens,
			[itemValue]: toggleGroupSheens[itemValue] === 1 ? 2 : 1,
		};
	}
</script>

{#if demo === "checkbox"}
	<div class="vc-stage">
		<div
			class={reference ? "vc-ref-row" : "vc-ref-row vc-checkbox-fx"}
			data-checked={reference ? undefined : checked ? "true" : "false"}
		>
			<Checkbox
				id={reference ? "ref-checkbox" : "valar-checkbox"}
				bind:checked
				onCheckedChange={(next) => log("change", Boolean(next))}
			/>
			<Label for={reference ? "ref-checkbox" : "valar-checkbox"}>{checkboxLabel}</Label>
		</div>
	</div>
{:else if demo === "checkbox-group"}
	<div class="vc-stage vc-stage--stretch">
		{#if reference}
			{#if cbgOpts.length === 0}
				<p class="vc-empty">暂无可选项</p>
			{:else}
				<CheckboxGroup
					class="vc-ref-stack"
					bind:value={groupValue}
					onValueChange={(next) => log("change", next)}
				>
					{#each cbgOpts as opt (opt.value)}
						<div class="vc-ref-item">
							<Checkbox id={`ref-cbg-${opt.value}`} value={opt.value} disabled={opt.disabled} />
							<div class="vc-ref-meta">
								<Label for={`ref-cbg-${opt.value}`}>{opt.label}</Label>
								{#if opt.description}
									<span class="vc-ref-desc">{opt.description}</span>
								{/if}
							</div>
						</div>
					{/each}
				</CheckboxGroup>
			{/if}
		{:else}
			<IconiqCheckboxGroup
				options={cbgOpts}
				bind:value={groupValue}
				maxVisible={caseName === "collapsed" ? 3 : undefined}
				onChange={(next) => log("change", next)}
			/>
		{/if}
	</div>
{:else if demo === "radiogroup"}
	<div class="vc-stage vc-stage--stretch">
		{#if reference}
			{#if rgOpts.length === 0}
				<p class="vc-empty">暂无可选项</p>
			{:else}
				<RadioGroup
					class="vc-ref-stack"
					bind:value={radioValue}
					onValueChange={(next) => log("change", next)}
				>
					{#each rgOpts as opt (opt.value)}
						<div class="vc-ref-item">
							<RadioGroupItem id={`ref-rg-${opt.value}`} value={opt.value} />
							<div class="vc-ref-meta">
								<Label for={`ref-rg-${opt.value}`}>{opt.label}</Label>
								{#if opt.description}
									<span class="vc-ref-desc">{opt.description}</span>
								{/if}
							</div>
						</div>
					{/each}
				</RadioGroup>
			{/if}
		{:else}
			<IconiqRadioGroup
				ariaLabel="同步方式"
				options={rgOpts}
				bind:value={radioValue}
				name="sync-mode"
				onChange={(next) => log("change", next)}
			/>
		{/if}
	</div>
{:else if demo === "switch"}
	<div class="vc-stage">
		<div class="vc-ref-row" class:vc-press={!reference}>
			{#if caseName === "left"}
				<Label for="ref-switch">{switchLabel}</Label>
			{/if}
			<Switch
				id="ref-switch"
				bind:checked={switchValue}
				{disabled}
				onCheckedChange={(next) => log("change", next)}
			/>
			{#if caseName !== "left"}
				<Label for="ref-switch">{switchLabel}</Label>
			{/if}
		</div>
	</div>
{:else if demo === "toggle"}
	<div class="vc-stage">
		{#if reference}
			<Toggle
				aria-label="加粗"
				variant={caseName === "outline" ? "outline" : "default"}
				{disabled}
				bind:pressed={togglePressed}
				onPressedChange={(next) => log("change", next)}
			>
				<span>B</span>
				<span>加粗</span>
			</Toggle>
		{:else}
			<Toggle
				aria-label="加粗"
				variant={caseName === "outline" ? "outline" : "default"}
				{disabled}
				class="vc-toggle-fx"
				data-sheen={toggleSheen || undefined}
				bind:pressed={togglePressed}
				onPressedChange={(next) => {
					if (!isReducedMotion()) toggleSheen = toggleSheen === 1 ? 2 : 1;
					log("change", next);
				}}
			>
				<span class="vc-toggle-sheen" aria-hidden="true"></span>
				<span class="vc-toggle-content">
					<span>B</span>
					<span>加粗</span>
				</span>
			</Toggle>
		{/if}
	</div>
{:else if demo === "togglegroup"}
	<div class="vc-stage">
		{#if isSingleToggle}
			<ToggleGroup
				type="single"
				aria-label={reference ? undefined : "文字样式"}
				variant="outline"
				spacing={0}
				orientation={isVerticalToggle ? "vertical" : "horizontal"}
				{disabled}
				bind:value={toggleGroupSingle}
				onValueChange={(next) => log("change", next ? [next] : [])}
			>
				{#each toggleGroupOptions as opt (opt.value)}
					{#if reference}
						<ToggleGroupItem value={opt.value} aria-label={opt.label}>
							{opt.short}
						</ToggleGroupItem>
					{:else}
						<ToggleGroupItem
							value={opt.value}
							aria-label={opt.label}
							class="vc-toggle-fx"
							data-sheen={toggleGroupSheens[opt.value]}
							onclick={() => pulseItemSheen(opt.value)}
						>
							<span class="vc-toggle-sheen" aria-hidden="true"></span>
							<span class="vc-toggle-content">{opt.short}</span>
						</ToggleGroupItem>
					{/if}
				{/each}
			</ToggleGroup>
		{:else}
			<ToggleGroup
				type="multiple"
				aria-label={reference ? undefined : "文字样式"}
				variant="outline"
				spacing={0}
				orientation={isVerticalToggle ? "vertical" : "horizontal"}
				{disabled}
				bind:value={toggleGroupMulti}
				onValueChange={(next) => log("change", next)}
			>
				{#each toggleGroupOptions as opt (opt.value)}
					{#if reference}
						<ToggleGroupItem value={opt.value} aria-label={opt.label}>
							{opt.short}
						</ToggleGroupItem>
					{:else}
						<ToggleGroupItem
							value={opt.value}
							aria-label={opt.label}
							class="vc-toggle-fx"
							data-sheen={toggleGroupSheens[opt.value]}
							onclick={() => pulseItemSheen(opt.value)}
						>
							<span class="vc-toggle-sheen" aria-hidden="true"></span>
							<span class="vc-toggle-content">{opt.short}</span>
						</ToggleGroupItem>
					{/if}
				{/each}
			</ToggleGroup>
		{/if}
	</div>
{:else if demo === "slider"}
	<div class="vc-stage vc-stage--stretch">
		{#if reference}
			<div class="vc-ref-slider-wrap">
				<div class="vc-ref-slider-head">
					<span>{isRangeSlider ? "预算区间" : "输出音量"}</span>
					<span>
						{isRangeSlider ? `${sliderRange[0]}% – ${sliderRange[1]}%` : `${sliderSingle}%`}
					</span>
				</div>
				{#if isRangeSlider}
					<Slider
						type="multiple"
						min={0}
						max={100}
						step={5}
						{disabled}
						value={sliderRange}
						onValueChange={(next) => {
							const tuple: [number, number] = [next[0] ?? 0, next[1] ?? 100];
							sliderRange = tuple;
							log("change", tuple);
						}}
						onValueCommit={(next) => log("commit", next)}
					/>
				{:else}
					<Slider
						type="single"
						min={0}
						max={100}
						step={5}
						{disabled}
						bind:value={sliderSingle}
						onValueChange={(next) => log("change", next)}
						onValueCommit={(next) => log("commit", next)}
					/>
				{/if}
			</div>
		{:else}
			<IconiqSlider
				label={isRangeSlider ? "预算区间" : "输出音量"}
				min={0}
				max={100}
				step={5}
				range={isRangeSlider}
				value={isRangeSlider ? sliderRange : sliderSingle}
				showValue
				formatValue={(n) => `${n}%`}
				marks={sliderMarks}
				marksInteractive
				{disabled}
				invalid={isInvalidSlider}
				name={isRangeSlider ? "budget" : "volume"}
				description={isInvalidSlider ? "" : "支持拖动、点击刻度与键盘方向键"}
				errorMessage={isInvalidSlider ? "音量低于推荐阈值" : ""}
				onChange={(next) => {
					if (isRangeSlider && Array.isArray(next)) sliderRange = next;
					else if (typeof next === "number") sliderSingle = next;
					log("change", next);
				}}
				onValueCommit={(next) => log("commit", next)}
			/>
		{/if}
	</div>
{:else}
	<div class="vc-stage">
		{#if reference}
			<RadioGroup
				class="vc-ref-row"
				disabled={isReadonlyRating}
				value={String(ratingValue)}
				onValueChange={(next) => {
					ratingValue = Number(next);
					log("change", ratingValue);
				}}
			>
				{#each Array.from({ length: ratingMax }, (_, i) => String(i + 1)) as star (star)}
					<div class="vc-ref-row">
						<RadioGroupItem id={`ref-rate-${star}`} value={star} />
						<Label for={`ref-rate-${star}`}>{star}★</Label>
					</div>
				{/each}
			</RadioGroup>
			<p class="vc-rating-caption">当前评分：{ratingValue} / {ratingMax}</p>
		{:else}
			<IconiqRating
				bind:value={ratingValue}
				max={ratingMax}
				readOnly={isReadonlyRating}
				onValueChange={(next) => log("change", next)}
			/>
			<p class="vc-rating-caption">当前评分：{ratingValue} / {ratingMax}</p>
		{/if}
	</div>
{/if}
