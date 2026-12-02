<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import RangeCalendar from "$lib/registry/ui/range-calendar/range-calendar.svelte";
	import type { DateRange } from "bits-ui";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<DateRange | undefined>({
		start: new CalendarDate(2025, 9, 9),
		end: new CalendarDate(2025, 9, 17),
	});

	const localizedStrings = {
		en: {
			title: "Book an appointment",
			description: "Select the dates for your appointment",
		},
		"zh-CN": {
			title: "预约",
			description: "选择预约日期",
		},
		es: {
			title: "Reserva una cita",
			description: "Selecciona las fechas para tu cita",
		},
	} as const;

	let locale: keyof typeof localizedStrings = $derived(chinese ? "zh-CN" : "en");

	const languageOptions = [
		{ label: "简体中文", value: "zh-CN" },
		{
			label: "English",
			value: "en",
		},
		{
			label: "Español",
			value: "es",
		},
	];

	const selectedLanguage = $derived(
		languageOptions.find((option) => option.value === locale)?.label ??
			(chinese ? "语言" : "Language")
	);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{localizedStrings[locale].title}</Card.Title>
		<Card.Description>{localizedStrings[locale].description}</Card.Description>
		<Card.Action>
			<Select.Root type="single" bind:value={locale}>
				<Select.Trigger class="w-[100px]" aria-label={chinese ? "选择语言" : "Select language"}>
					{selectedLanguage}
				</Select.Trigger>
				<Select.Content align="end">
					{#each languageOptions as option (option.value)}
						<Select.Item value={option.value}>{option.label}</Select.Item>
					{/each}
				</Select.Content>
			</Select.Root>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<RangeCalendar
			bind:value
			numberOfMonths={2}
			{locale}
			class="bg-transparent p-0"
			buttonVariant="outline"
		/>
	</Card.Content>
</Card.Root>
