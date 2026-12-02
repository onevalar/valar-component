<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="In Popover">
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="font-normal">
					<IconPlaceholder
						lucide="CalendarIcon"
						tabler="IconCalendar"
						hugeicons="CalendarIcon"
						phosphor="CalendarBlankIcon"
						remixicon="RiCalendarLine"
						data-icon="inline-start"
					/>
					{previewCopy("Open Calendar", "打开日历")}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-auto p-0" align="start">
			<Calendar locale={previewCopy("en-US", "zh-CN")} type="single" />
		</Popover.Content>
	</Popover.Root>
</Example>
