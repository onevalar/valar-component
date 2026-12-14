<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import { Badge } from "@valar/svelte-ui/badge";
	import { Button } from "@valar/svelte-ui/button";
	import { Calendar as ValarCalendar } from "@valar/svelte-ui/calendar";
	import { DatePicker as ValarDatePicker, type Timeframe } from "@valar/svelte-ui/date-picker";
	import { demo, log, reference } from "../../../fixture";
	import { getDateKey } from "../../../groups/dates/calendar-core";
	import {
		DEMO_MONTH,
		DEMO_RANGE,
		DEMO_TODAY,
		INVALID_TIMEZONE,
		TIMEZONE_PRESETS,
		datesCase,
		formatRangeLog,
		isDemoEventDay,
		isWeekend,
	} from "../../../groups/dates/fixtures";
	import { formatTimezoneTime, resolveTimezone } from "../../../groups/dates/timezone-core";
	import "../../../groups/dates/dates.css";
	import Calendar from "./Calendar.svelte";
	import DatePicker from "./DatePicker.svelte";
	import Timezone from "./Timezone.svelte";
	import WeekCalendar from "./WeekCalendar.svelte";

	let refDate = $state<DateValue | undefined>(
		new CalendarDate(DEMO_TODAY.getFullYear(), DEMO_TODAY.getMonth() + 1, DEMO_TODAY.getDate()),
	);
	let refTimeframe = $state<Timeframe | undefined>(undefined);
	let zone = $state(datesCase === "invalid" ? INVALID_TIMEZONE : TIMEZONE_PRESETS[0].zone);
	let live = $state(true);

	const refResolved = $derived(resolveTimezone(zone));
	const refStaticLabel = $derived(
		refResolved
			? formatTimezoneTime({
					date: new Date(),
					timeZone: refResolved,
					format: datesCase === "24h" ? "24h" : "12h",
					showZoneLabel: true,
					zoneName: datesCase === "offset" ? "offset" : "abbreviation",
					live: false,
				})
			: `Unknown timezone: ${zone}`,
	);
</script>

<div class="dates-lab">
	{#if reference}
		{#if demo === "calendar" || demo === "week-calendar"}
			<ValarCalendar
				type="single"
				bind:value={refDate}
				onValueChange={(v) => log("select", v ? v.toString() : null)}
			/>
		{:else if demo === "date-picker"}
			<ValarDatePicker
				label="Target date"
				bind:value={refTimeframe}
				onValueChange={(v) => log("change", v ?? null)}
			/>
		{:else}
			<Badge variant={refResolved ? "secondary" : "destructive"}>{refStaticLabel}</Badge>
			<span class="dates-tz-meta">Valar 现有无实时时区时钟，仅以静态 Badge 参照</span>
		{/if}
	{:else if demo === "calendar"}
		{#if datesCase === "range"}
			<Calendar
				mode="range"
				size="sm"
				defaultMonth={DEMO_MONTH}
				defaultRange={DEMO_RANGE}
				modifiers={{ event: isDemoEventDay }}
				modifierLabels={{ event: "Event" }}
				onRangeSelect={(r) => log("range", formatRangeLog(r))}
				onMonthChange={(m) => log("month", getDateKey(m).slice(0, 7))}
			/>
		{:else}
			<Calendar
				mode="single"
				size="sm"
				defaultMonth={DEMO_MONTH}
				defaultSelected={DEMO_TODAY}
				disabled={datesCase === "disabled" ? isWeekend : undefined}
				modifiers={{ event: isDemoEventDay }}
				modifierLabels={{ event: "Event" }}
				name="event-date"
				onSelect={(d) => log("select", d ? getDateKey(d) : null)}
				onMonthChange={(m) => log("month", getDateKey(m).slice(0, 7))}
			/>
		{/if}
	{:else if demo === "date-picker"}
		<DatePicker
			defaultValue={datesCase === "clearable" ? DEMO_TODAY : null}
			clearable={datesCase === "clearable"}
			disabled={datesCase === "disabled"}
			ariaInvalid={datesCase === "invalid" || undefined}
			name="due-date"
			placeholder="Select a date"
			size="sm"
			onChange={(d) => log("change", d ? getDateKey(d) : null)}
			onOpenChange={(open) => log("open", open)}
		/>
	{:else if demo === "week-calendar"}
		<WeekCalendar
			defaultSelected={DEMO_TODAY}
			defaultExpanded={datesCase === "expanded"}
			weekStartsOn={datesCase === "monday" ? 1 : 0}
			onSelect={(d) => log("select", getDateKey(d))}
			onExpandedChange={(expanded) => log("expanded", expanded)}
		/>
	{:else}
		<div class="dates-tz-card">
			<Timezone
				{zone}
				format={datesCase === "24h" ? "24h" : "12h"}
				zoneName={datesCase === "offset" ? "offset" : "abbreviation"}
				{live}
				onError={(bad) => log("error", bad)}
			/>
			<div class="dates-tz-controls" role="group" aria-label="选择时区">
				{#each TIMEZONE_PRESETS as preset (preset.zone)}
					<Button
						type="button"
						variant={zone === preset.zone ? "default" : "outline"}
						size="xs"
						shape="pill"
						class="dates-tz-chip"
						aria-pressed={zone === preset.zone}
						onclick={() => {
							zone = preset.zone;
							log("zone", preset.zone);
						}}
					>
						{preset.label}
					</Button>
				{/each}
				<Button
					type="button"
					variant={live ? "default" : "outline"}
					size="xs"
					shape="pill"
					class="dates-tz-chip"
					aria-pressed={live}
					onclick={() => {
						live = !live;
						log("live", live);
					}}
				>
					{live ? "秒跳: 开" : "秒跳: 关"}
				</Button>
			</div>
		</div>
	{/if}
</div>
