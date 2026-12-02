<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import { getLocalTimeZone, today, type CalendarDate } from "@internationalized/date";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	const id = $props.id();

	let open = $state(false);
	let value = $state<CalendarDate | undefined>();
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-date" class="px-1">{chinese ? "出生日期" : "Date of birth"}</Label>
	<Popover.Root bind:open>
		<Popover.Trigger id="{id}-date">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="w-48 justify-between font-normal">
					{value
						? value.toDate(getLocalTimeZone()).toLocaleDateString(chinese ? "zh-CN" : "en-US")
						: chinese
							? "选择日期"
							: "Select date"}
					<ChevronDownIcon />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-auto overflow-hidden p-0" align="start">
			<Calendar
				locale={chinese ? "zh-CN" : "en-US"}
				type="single"
				bind:value
				captionLayout="dropdown"
				onValueChange={() => {
					open = false;
				}}
				maxValue={today(getLocalTimeZone())}
			/>
		</Popover.Content>
	</Popover.Root>
</div>
