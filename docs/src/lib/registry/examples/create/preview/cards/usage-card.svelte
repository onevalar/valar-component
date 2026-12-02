<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import CircularGauge from "../../vercel/circular-gauge.svelte";

	const items = [
		{
			get name() {
				return previewCopy("Edge Requests", "边缘请求");
			},
			get value() {
				return previewCopy("$1.83K", "$1,830");
			},
			percentage: 67.34,
		},
		{
			get name() {
				return previewCopy("Fast Data Transfer", "高速数据传输");
			},
			percentage: 52.18,
			value: "$952.51",
		},
		{
			get name() {
				return previewCopy("Monitoring data points", "监控数据点");
			},
			percentage: 89.42,
			value: "$901.20",
		},
		{
			get name() {
				return previewCopy("Web Analytics Events", "网站分析事件");
			},
			percentage: 45.67,
			value: "$603.71",
		},
		{
			get name() {
				return previewCopy("ISR Writes", "ISR 写入");
			},
			percentage: 26.23,
			get value() {
				return previewCopy("524.52K / 2M", "52.452 万 / 200 万");
			},
		},
		{
			get name() {
				return previewCopy("Function Duration", "函数运行时长");
			},
			percentage: 5.11,
			get value() {
				return previewCopy("5.11 GB Hrs / 1K GB Hrs", "5.11 / 1,000 GB·小时");
			},
		},
	];
</script>

<Card.Root class="w-full max-w-sm gap-4">
	<Card.Header>
		<Card.Title class="px-1 text-sm"
			>{previewCopy("5 days remaining in cycle", "本周期还剩 5 天")}</Card.Title
		>
	</Card.Header>
	<Card.Content>
		<Item.Group class="gap-0">
			{#each items as item (item.name)}
				<Item.Root size="xs" class="px-0 group-hover/item-group:bg-transparent">
					{#snippet child({ props })}
						<a href="#/" {...props}>
							<Item.Media variant="icon" class="text-primary">
								<CircularGauge percentage={item.percentage} />
							</Item.Media>
							<Item.Content class="inline-block truncate">
								<Item.Title class="inline">{item.name}</Item.Title>
							</Item.Content>
							<Item.Actions>
								<span class="font-mono text-xs font-medium text-muted-foreground tabular-nums">
									{item.value}
								</span>
							</Item.Actions>
						</a>
					{/snippet}
				</Item.Root>
			{/each}
		</Item.Group>
	</Card.Content>
</Card.Root>
