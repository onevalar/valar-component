<script lang="ts">
	import { wb } from "$lib/features/workbench/copy.js";
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { CALENDAR_SPEC } from "./calendar-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const date = new CalendarDate(2026, 11, 12);
	let widths = $state({ current: 0, before: 0 });
	let states = $state({
		current: {
			single: date as DateValue | undefined,
			multiple: [date, date.add({ days: 3 })] as DateValue[],
			locale: wb("zh-CN", "en-US"),
			caption: "dropdown" as "dropdown" | "label",
			bounded: true,
			disabled: false,
			multi: true,
		},
		before: {
			single: date as DateValue | undefined,
			multiple: [date, date.add({ days: 3 })] as DateValue[],
			locale: wb("zh-CN", "en-US"),
			caption: "dropdown" as "dropdown" | "label",
			bounded: true,
			disabled: false,
			multi: true,
		},
	});
	const unavailable = (value: DateValue) => value.day === 18;
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="calendar-canvas grid min-w-0 gap-5 p-2" bind:clientWidth={widths[pane]}>
		<p class="text-xs text-muted-foreground">
			{wb(
				"真实单选／多选；方向键移动、Enter选择。边界为11月5日至12月24日，18日不可选。月数按当前画布宽度减少，不按浏览器宽度挤压。",
				"Use the arrow keys to move and Enter to select one or several dates. The range runs from November 5 to December 24; the 18th is unavailable. The number of months adapts to the canvas width.",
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
		<section
			class="grid min-w-0 justify-items-start gap-2"
			aria-labelledby={`${id}-${pane}-single`}
		>
			<h3 id={`${id}-${pane}-single`} class="text-sm">{wb("单个日期", "Single date")}</h3>
			<Calendar
				type="single"
				bind:value={states[pane].single}
				placeholder={date}
				locale={states[pane].locale}
				captionLayout={states[pane].caption}
				weekStartsOn={1}
				numberOfMonths={states[pane].multi && widths[pane] >= 640 ? 2 : 1}
				minValue={states[pane].bounded ? new CalendarDate(2026, 11, 5) : undefined}
				maxValue={states[pane].bounded ? new CalendarDate(2026, 12, 24) : undefined}
				isDateDisabled={unavailable}
				disabled={states[pane].disabled}
				aria-labelledby={`${id}-${pane}-single`}
			/>
			<output class="text-xs text-muted-foreground" aria-live="polite"
				>{wb("已选：", "Selected: ")}{states[pane].single?.toString() ??
					wb("未选择", "None selected")}</output
			>
		</section>
		<section
			class="grid min-w-0 justify-items-start gap-2"
			aria-labelledby={`${id}-${pane}-multiple`}
		>
			<h3 id={`${id}-${pane}-multiple`} class="text-sm">{wb("多个独立日期", "Multiple dates")}</h3>
			<Calendar
				type="multiple"
				bind:value={states[pane].multiple}
				placeholder={date}
				locale={states[pane].locale}
				captionLayout={states[pane].caption}
				weekStartsOn={1}
				minValue={states[pane].bounded ? new CalendarDate(2026, 11, 5) : undefined}
				maxValue={states[pane].bounded ? new CalendarDate(2026, 12, 24) : undefined}
				isDateDisabled={unavailable}
				disabled={states[pane].disabled}
				aria-labelledby={`${id}-${pane}-multiple`}
			/>
			<output class="text-xs break-words text-muted-foreground" aria-live="polite"
				>{wb("已选：", "Selected: ")}{states[pane].multiple
					.map((value) => value.toString())
					.join(wb("、", ", ")) || wb("未选择", "None selected")}</output
			>
		</section>
		<Button
			class="justify-self-start"
			variant="outline"
			onclick={() => {
				states[pane].single = undefined;
				states[pane].multiple = [];
			}}>{wb("清空当前画布日期", "Clear dates in this pane")}</Button
		>
	</div>
{/snippet}

<ComponentTuner spec={CALENDAR_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	/* The source uses viewport md:flex-row; the tuner must use its own pane width instead. */
	.calendar-canvas :global([data-slot="calendar"] > div) {
		flex-direction: row;
	}
</style>
