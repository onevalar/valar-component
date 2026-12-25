<script lang="ts">
	import {
		getDayOfWeek,
		GregorianCalendar,
		isEqualMonth,
		toCalendar,
		type DateValue,
	} from "@internationalized/date";
	import { Calendar as CalendarPrimitive } from "bits-ui";
	import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";
	import CalendarCaption from "./calendar-caption.svelte";
	import CalendarCell from "./calendar-cell.svelte";
	import CalendarDay from "./calendar-day.svelte";
	import CalendarGridBody from "./calendar-grid-body.svelte";
	import CalendarGridHead from "./calendar-grid-head.svelte";
	import CalendarGridRow from "./calendar-grid-row.svelte";
	import CalendarGrid from "./calendar-grid.svelte";
	import CalendarHeadCell from "./calendar-head-cell.svelte";
	import CalendarHeader from "./calendar-header.svelte";
	import CalendarMonth from "./calendar-month.svelte";
	import CalendarMonths from "./calendar-months.svelte";
	import CalendarNav from "./calendar-nav.svelte";
	import CalendarNextButton from "./calendar-next-button.svelte";
	import CalendarPrevButton from "./calendar-prev-button.svelte";
	import type { ButtonVariant } from "../button/button.svelte";
	import type { Snippet } from "svelte";

	let {
		ref = $bindable(null),
		value = $bindable(),
		placeholder = $bindable(),
		class: className,
		appearance = "default",
		weekdayFormat = "short",
		buttonVariant = "ghost",
		captionLayout = "label",
		locale: suppliedLocale,
		weekStartsOn = 1,
		months: monthsProp,
		years,
		monthFormat: monthFormatProp,
		yearFormat = "numeric",
		day,
		showWeekNumbers = false,
		disableDaysOutsideMonth = false,
		...restProps
	}: WithoutChildrenOrChild<CalendarPrimitive.RootProps> & {
		appearance?: "default" | "compact" | "project-date";
		buttonVariant?: ButtonVariant;
		captionLayout?: "dropdown" | "dropdown-months" | "dropdown-years" | "label";
		months?: CalendarPrimitive.MonthSelectProps["months"];
		years?: CalendarPrimitive.YearSelectProps["years"];
		monthFormat?: CalendarPrimitive.MonthSelectProps["monthFormat"];
		yearFormat?: CalendarPrimitive.YearSelectProps["yearFormat"];
		day?: Snippet<[{ day: DateValue; outsideMonth: boolean }]>;
		/** Display ISO 8601 week numbers. The week containing January 4 is week 1. */
		showWeekNumbers?: boolean;
	} = $props();

	const locale = $derived(suppliedLocale ?? "zh-CN");
	const chineseNavigation = $derived(/^zh(?:-|$)/i.test(suppliedLocale ?? ""));
	const projectDate = $derived(appearance === "compact" || appearance === "project-date");
	const appearanceClass = $derived(projectDate && "cn-calendar-project-date");
	// The column header centers its band horizontally; the grid sizes it vertically.
	const weekendBand =
		"before:pointer-events-none before:absolute before:inset-y-1 before:-z-10 before:w-[calc((100%-var(--week-number-width))/7)] before:bg-[#f7f7f7] dark:before:bg-[lch(19.5%_1.3_272)]";
	const hasCaptionSelect = $derived(captionLayout !== "label");
	const monthFormat = $derived.by(() => {
		if (monthFormatProp) return monthFormatProp;
		if (captionLayout.startsWith("dropdown")) return "short";
		return "long";
	});
	const weekLabel = $derived(locale.startsWith("zh") ? "周" : "Week");
	const gregorian = new GregorianCalendar();

	function isoWeek(date: DateValue) {
		const thursday = toCalendar(date, gregorian).add({ days: 3 - getDayOfWeek(date, "en-GB") });
		const newYear = thursday.set({ month: 1, day: 1 });
		return Math.floor((gregorian.toJulianDay(thursday) - gregorian.toJulianDay(newYear)) / 7) + 1;
	}
</script>

<!--
Discriminated Unions + Destructing (required for bindable) do not
get along, so we shut typescript up by casting `value` to `never`.
-->
<CalendarPrimitive.Root
	bind:value={value as never}
	bind:ref
	bind:placeholder
	{weekdayFormat}
	{disableDaysOutsideMonth}
	data-slot="calendar"
	data-appearance={appearance === "default" ? undefined : appearance}
	data-caption-layout={captionLayout}
	class={cn(
		"cn-calendar group/calendar bg-background in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
		"cn-calendar-geometry",
		appearanceClass,
		className
	)}
	{locale}
	{weekStartsOn}
	{monthFormat}
	{yearFormat}
	{...restProps}
>
	{#snippet children({ months, weekdays })}
		<CalendarMonths>
			<CalendarNav data-slot="calendar-nav">
				<CalendarPrevButton
					variant={buttonVariant}
					aria-label={chineseNavigation ? "上个月" : undefined}
				/>
				<CalendarNextButton
					variant={buttonVariant}
					aria-label={chineseNavigation ? "下个月" : undefined}
				/>
			</CalendarNav>
			{#each months as month, monthIndex (month)}
				<CalendarMonth
					data-slot="calendar-month"
					class={hasCaptionSelect
						? "min-w-[calc(max(var(--cell-size),1.75rem)*2+11rem)]"
						: undefined}
				>
					<CalendarHeader
						class={cn(
							projectDate && "bg-white dark:bg-[lch(16.433%_1.3_272)]",
							hasCaptionSelect &&
								"justify-center! gap-2 px-[calc(max(var(--cell-size),1.75rem)+0.5rem)]!"
						)}
					>
						<CalendarCaption
							{captionLayout}
							months={monthsProp}
							{monthFormat}
							{years}
							{yearFormat}
							month={month.value}
							bind:placeholder
							{locale}
							{monthIndex}
						/>
					</CalendarHeader>
					<CalendarGrid
						class={projectDate
							? "relative isolate bg-white dark:bg-[lch(16.433%_1.3_272)]"
							: undefined}
						style={projectDate
							? `--week-number-width: ${showWeekNumbers ? "var(--cell-size)" : "0px"}`
							: undefined}
					>
						<CalendarGridHead
							class={projectDate
								? "shadow-[inset_0_-1px_rgb(0_0_0/.10)] dark:shadow-[inset_0_-1px_rgb(255_255_255/.10)]"
								: undefined}
						>
							<CalendarGridRow class="select-none">
								{#if showWeekNumbers}
									<CalendarHeadCell
										aria-label={weekLabel}
										title={weekLabel}
										class={projectDate ? "flex-none!" : undefined}
									>
										{locale.startsWith("zh") ? "周" : "Wk"}
									</CalendarHeadCell>
								{/if}
								{#each weekdays as weekday, i (i)}
									{@const weekdayIndex = (weekStartsOn + i) % 7}
									{@const weekend = projectDate && (weekdayIndex === 6 || weekdayIndex === 0)}
									<CalendarHeadCell
										data-weekend={weekend ? "" : undefined}
										class={cn(
											hasCaptionSelect && "flex-1",
											weekend && weekendBand,
											weekend &&
												(weekdayIndex === 6 ? "before:rounded-s-lg" : "before:rounded-e-lg")
										)}
									>
										{weekday.slice(0, 2)}
									</CalendarHeadCell>
								{/each}
							</CalendarGridRow>
						</CalendarGridHead>
						<CalendarGridBody>
							{#each month.weeks as weekDates (weekDates)}
								<CalendarGridRow class="mt-2 w-full">
									{#if showWeekNumbers && weekDates[0]}
										{@const number = isoWeek(weekDates[0])}
										<th
											scope="row"
											aria-label={locale.startsWith("zh") ? `第 ${number} 周` : `Week ${number}`}
											class="grid size-(--cell-size) shrink-0 place-items-center text-xs font-normal text-muted-foreground tabular-nums select-none"
										>
											{number}
										</th>
									{/if}
									{#each weekDates as date (date)}
										<CalendarCell
											{date}
											month={month.value}
											class={hasCaptionSelect
												? "flex flex-1 items-center justify-center"
												: undefined}
										>
											{#if day}
												{@render day({
													day: date,
													outsideMonth: !isEqualMonth(date, month.value),
												})}
											{:else}
												<CalendarDay />
											{/if}
										</CalendarCell>
									{/each}
								</CalendarGridRow>
							{/each}
						</CalendarGridBody>
					</CalendarGrid>
				</CalendarMonth>
			{/each}
		</CalendarMonths>
	{/snippet}
</CalendarPrimitive.Root>
