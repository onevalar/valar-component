<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import { getLocalTimeZone } from "@internationalized/date";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import RangeCalendar from "$lib/registry/ui/range-calendar/range-calendar.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import type { DateRange } from "bits-ui";

	let { chinese = false }: { chinese?: boolean } = $props();

	const id = $props.id();

	let open = $state(false);
	let value = $state<DateRange | undefined>();
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-dates" class="px-1">{chinese ? "选择住宿日期" : "Select your stay"}</Label>
	<Popover.Root bind:open>
		<Popover.Trigger id="{id}-dates">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="w-56 justify-between font-normal">
					{value?.start && value?.end
						? `${value.start.toDate(getLocalTimeZone()).toLocaleDateString(chinese ? "zh-CN" : "en-US")} - ${value.end.toDate(getLocalTimeZone()).toLocaleDateString(chinese ? "zh-CN" : "en-US")}`
						: chinese
							? "选择日期"
							: "Select date"}
					<ChevronDownIcon />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-auto overflow-hidden p-0" align="start">
			<RangeCalendar locale={chinese ? "zh-CN" : "en-US"} bind:value captionLayout="dropdown" />
		</Popover.Content>
	</Popover.Root>
</div>
