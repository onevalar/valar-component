<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import { cubicInOut } from "svelte/easing";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "工具提示 · 高级" : "Tooltip - Advanced");
	const locale = $derived(chinese ? "zh-CN" : "en-US");

	const chartData = [
		{ date: "2024-07-15", running: 450, swimming: 300 },
		{ date: "2024-07-16", running: 380, swimming: 420 },
		{ date: "2024-07-17", running: 520, swimming: 120 },
		{ date: "2024-07-18", running: 140, swimming: 550 },
		{ date: "2024-07-19", running: 600, swimming: 350 },
		{ date: "2024-07-20", running: 480, swimming: 400 },
	];

	const chartConfig = $derived({
		running: { label: chinese ? "跑步" : "Running", color: "var(--chart-1)" },
		swimming: { label: chinese ? "游泳" : "Swimming", color: "var(--chart-2)" },
	} satisfies Chart.ChartConfig);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{title}</Card.Title>
		<Card.Description
			>{chinese
				? "自定义提示内容，并显示合计值。"
				: "Tooltip with custom formatter and total."}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<Chart.Container role="group" aria-label={title} config={chartConfig}>
			<BarChart
				data={chartData}
				xScale={scaleBand().padding(0.25)}
				x="date"
				axis="x"
				rule={false}
				series={[
					{
						key: "running",
						label: chartConfig.running.label,
						color: chartConfig.running.color,
						props: { rounded: "bottom" },
					},
					{
						key: "swimming",
						label: chartConfig.swimming.label,
						color: chartConfig.swimming.color,
					},
				]}
				seriesLayout="stack"
				grid={false}
				highlight={false}
				props={{
					bars: {
						stroke: "none",
						motion: { type: "tween", duration: 500, easing: cubicInOut },
					},
					xAxis: {
						format: (d) =>
							new Date(d).toLocaleDateString(locale, {
								timeZone: "UTC",
								weekday: "short",
							}),
						tickLabelProps: {
							svgProps: {
								y: 13,
							},
						},
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel class="w-[180px]">
						{#snippet formatter({ item, name, index, value, payload })}
							<div
								style="--color-bg: var(--color-{item.key})"
								class="size-2.5 shrink-0 rounded-[2px] bg-(--color-bg)"
							></div>
							{chartConfig[name as keyof typeof chartConfig]?.label || name}
							<div
								class="ms-auto flex items-baseline gap-0.5 font-mono font-medium text-foreground tabular-nums"
							>
								{value}
								<span class="font-normal text-muted-foreground"> {chinese ? "千卡" : "kcal"} </span>
							</div>
							<!-- Add this after the last item-->
							{#if index === 1}
								{@const total = payload.reduce((sum, p) => sum + (Number(p.value) || 0), 0)}
								<div
									class="mt-1.5 flex basis-full items-center border-t pt-1.5 text-xs font-medium text-foreground"
								>
									{chinese ? "合计" : "Total"}
									<div
										class="ms-auto flex items-baseline gap-0.5 font-mono font-medium text-foreground tabular-nums"
									>
										{total}
										<span class="font-normal text-muted-foreground">
											{chinese ? "千卡" : "kcal"}
										</span>
									</div>
								</div>
							{/if}
						{/snippet}
					</Chart.Tooltip>
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
