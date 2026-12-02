<script lang="ts">
	import { DateFormatter, type DateValue, getLocalTimeZone } from "@internationalized/date";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";

	const defaultCopy = {
		date: "Date",
		pickADate: "Pick a date",
		locale: "en-US",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const df = $derived(
		new DateFormatter(copy.locale, {
			dateStyle: "long",
		})
	);

	let value = $state<DateValue | undefined>();
</script>

<Field.Field class="mx-auto w-44">
	<Field.Label for="date-picker-simple">{copy.date}</Field.Label>
	<Popover.Root>
		<Popover.Trigger id="date-picker-simple">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="justify-start font-normal">
					{value ? df.format(value.toDate(getLocalTimeZone())) : copy.pickADate}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-auto p-0" align="start">
			<Calendar locale={copy.locale} type="single" bind:value />
		</Popover.Content>
	</Popover.Root>
</Field.Field>
