<script lang="ts">
	import { getLocalTimeZone, today, type DateValue } from "@internationalized/date";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";

	let date = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Upcoming Payments", "即将付款")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Select a date to view scheduled payments.",
				"选择日期，查看预定付款。"
			)}</Card.Description
		>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<Item.Root variant="outline" class="justify-center">
			<Calendar
				type="single"
				calendarLabel={previewCopy("Payment calendar", "付款日历")}
				locale={previewCopy("en-US", "zh-CN")}
				bind:value={date}
				class="w-full [--cell-size:--spacing(8)] md:[--cell-size:--spacing(10)]"
			/>
		</Item.Root>
		<Item.Group class="w-full">
			<Item.Root variant="muted">
				<Item.Content>
					<Item.Title>{previewCopy("Netflix Subscription", "Netflix 订阅")}</Item.Title>
					<Item.Description>{previewCopy("Apr 15, 2024", "2024 年 4 月 15 日")}</Item.Description>
				</Item.Content>
				<Badge variant="secondary">$19.99</Badge>
			</Item.Root>
			<Item.Root variant="muted">
				<Item.Content>
					<Item.Title>{previewCopy("Rent Payment", "房租")}</Item.Title>
					<Item.Description>{previewCopy("Apr 1, 2024", "2024 年 4 月 1 日")}</Item.Description>
				</Item.Content>
				<Badge variant="secondary">$2,400.00</Badge>
			</Item.Root>
			<Item.Root variant="muted">
				<Item.Content>
					<Item.Title>{previewCopy("Auto Insurance", "汽车保险")}</Item.Title>
					<Item.Description>{previewCopy("Apr 22, 2024", "2024 年 4 月 22 日")}</Item.Description>
				</Item.Content>
				<Badge variant="secondary">$186.00</Badge>
			</Item.Root>
		</Item.Group>
	</Card.Content>
</Card.Root>
