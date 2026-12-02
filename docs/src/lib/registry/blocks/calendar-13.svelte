<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import * as Select from "$lib/registry/ui/select/index.js";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";
	import { Label } from "$lib/registry/ui/label/index.js";
	import type { ComponentProps } from "svelte";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<CalendarDate>(new CalendarDate(2025, 6, 12));
	let dropdown = $state<ComponentProps<typeof Calendar>["captionLayout"]>("dropdown");

	const dropdownOptions = $derived([
		{
			label: chinese ? "月份与年份" : "Month and Year",
			value: "dropdown",
		},
		{
			label: chinese ? "仅月份" : "Month Only",
			value: "dropdown-months",
		},
		{
			label: chinese ? "仅年份" : "Year Only",
			value: "dropdown-years",
		},
	]);

	const selectedDropdown = $derived(
		dropdownOptions.find((option) => option.value === dropdown)?.label ??
			(chinese ? "下拉菜单" : "Dropdown")
	);

	const id = $props.id();
</script>

<div class="flex flex-col gap-4">
	<Calendar
		locale={chinese ? "zh-CN" : "en-US"}
		type="single"
		bind:value
		class="rounded-lg border shadow-sm"
		captionLayout={dropdown}
	/>
	<div class="flex flex-col gap-3">
		<Label for="{id}-dropdown" class="px-1">{chinese ? "下拉菜单" : "Dropdown"}</Label>
		<Select.Root type="single" bind:value={dropdown}>
			<Select.Trigger id="{id}-dropdown" size="sm" class="w-full bg-background">
				{selectedDropdown}
			</Select.Trigger>
			<Select.Content align="center">
				{#each dropdownOptions as option (option.value)}
					<Select.Item value={option.value}>{option.label}</Select.Item>
				{/each}
			</Select.Content>
		</Select.Root>
	</div>
</div>
