<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { RangeCalendar } from "$lib/registry/ui/range-calendar/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example
	title={previewCopy("Range Multiple Months", "跨月日期范围")}
	containerClass="lg:col-span-full 2xl:col-span-full"
	class="p-12"
>
	<Card.Root class="mx-auto w-fit p-0">
		<Card.Content class="p-0">
			<RangeCalendar numberOfMonths={3} locale={previewCopy("es", "zh-CN")} fixedWeeks />
		</Card.Content>
	</Card.Root>
</Example>
