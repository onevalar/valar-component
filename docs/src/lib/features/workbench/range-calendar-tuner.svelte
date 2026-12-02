<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { RangeCalendar } from "$lib/registry/ui/range-calendar/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { RANGE_CALENDAR_SPEC } from "./range-calendar-tuning.js";
	import type { DateRange } from "bits-ui";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const start = new CalendarDate(2026, 11, 12);
	let widths = $state({ current: 0, before: 0 });
	let states = $state({
		current: {
			value: { start, end: start.add({ days: 8 }) } as DateRange | undefined,
			locale: wb("zh-CN", "en-US"),
			caption: "dropdown" as "dropdown" | "label",
			bounded: true,
			disabled: false,
			multi: true,
		},
		before: {
			value: { start, end: start.add({ days: 8 }) } as DateRange | undefined,
			locale: wb("zh-CN", "en-US"),
			caption: "dropdown" as "dropdown" | "label",
			bounded: true,
			disabled: false,
			multi: true,
		},
	});
	const unavailable = (value: DateValue) => value.day === 25;
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="range-calendar-canvas grid min-w-0 gap-5 p-2" bind:clientWidth={widths[pane]}>
		<p class="text-xs text-muted-foreground">
			{wb(
				"真实起止选择、范围中段与端点。边界为11月5日至12月24日，25日不可选。双月只在当前画布足够宽时显示；方向键与Enter仍由 Bits UI 处理。",
				"Select a start and end date between November 5 and December 24. The 25th is unavailable. Two months appear only when this canvas is wide enough. Bits UI handles arrow keys and Enter.",
			)}
		</p>
		<div class="flex flex-wrap items-center gap-3 text-xs">
			<label for={`${id}-${pane}-locale`}
				>{wb("语言", "Language")}
				<select
					id={`${id}-${pane}-locale`}
					bind:value={states[pane].locale}
					class="rounded border bg-background p-1"
				>
					<option value="zh-CN">{wb("中文 · 公历", "Chinese · Gregorian")}</option><option
						value="en-US">English</option
					><option value="ar-EG">العربية</option>
				</select>
			</label>
			<label for={`${id}-${pane}-caption`}
				>{wb("标题", "Caption")}
				<select
					id={`${id}-${pane}-caption`}
					bind:value={states[pane].caption}
					class="rounded border bg-background p-1"
				>
					<option value="dropdown">{wb("年月选择", "Month and year selectors")}</option><option
						value="label">{wb("文字", "Text")}</option
					>
				</select>
			</label>
			<label
				><input type="checkbox" bind:checked={states[pane].bounded} />
				{wb("日期边界", "Limit date range")}</label
			>
			<label
				><input type="checkbox" bind:checked={states[pane].disabled} />
				{wb("禁用", "Disabled")}</label
			>
			<label
				><input type="checkbox" bind:checked={states[pane].multi} />
				{wb("宽画布双月", "Two months on wide canvases")}</label
			>
		</div>
		<section class="grid min-w-0 justify-items-start gap-3" aria-labelledby={`${id}-${pane}-range`}>
			<h3 id={`${id}-${pane}-range`} class="text-sm">{wb("预订日期范围", "Reservation dates")}</h3>
			<RangeCalendar
				bind:value={states[pane].value}
				placeholder={start}
				locale={states[pane].locale}
				captionLayout={states[pane].caption}
				weekStartsOn={1}
				numberOfMonths={states[pane].multi && widths[pane] >= 640 ? 2 : 1}
				minValue={states[pane].bounded ? new CalendarDate(2026, 11, 5) : undefined}
				maxValue={states[pane].bounded ? new CalendarDate(2026, 12, 24) : undefined}
				isDateDisabled={unavailable}
				disabled={states[pane].disabled}
				aria-labelledby={`${id}-${pane}-range`}
			/>
			<output aria-live="polite" class="text-xs text-muted-foreground"
				>{states[pane].value?.start?.toString() ?? wb("选择开始日期", "Choose start date")} → {states[
					pane
				].value?.end?.toString() ?? wb("选择结束日期", "Choose end date")}</output
			>
		</section>
		<div class="flex flex-wrap gap-2">
			<Button variant="outline" onclick={() => (states[pane].value = undefined)}
				>{wb("清空当前范围", "Clear date range")}</Button
			>
			<Button
				variant="outline"
				onclick={() => (states[pane].value = { start, end: start.add({ days: 3 }) })}
				>{wb("四天预设", "Four-day preset")}</Button
			>
		</div>
	</div>
{/snippet}

<ComponentTuner spec={RANGE_CALENDAR_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	.range-calendar-canvas :global([data-slot="range-calendar"] > div) {
		flex-direction: row;
	}
</style>
