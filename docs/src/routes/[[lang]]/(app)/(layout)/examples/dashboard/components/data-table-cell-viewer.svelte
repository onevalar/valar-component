<script lang="ts">
	import TrendingUpIcon from "@tabler/icons-svelte/icons/trending-up";
	import { scaleUtc } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { AreaChart } from "layerchart";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { IsMobile } from "$lib/registry/hooks/is-mobile.svelte.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { copy, dateLabel } from "../../copy.js";
	import { dashboardLabel } from "../labels.js";
	import type { Schema } from "./schemas.js";

	const chartData = [
		{ date: new Date("2024-01-01"), desktop: 186, mobile: 80 },
		{ date: new Date("2024-02-01"), desktop: 305, mobile: 200 },
		{ date: new Date("2024-03-01"), desktop: 237, mobile: 120 },
		{ date: new Date("2024-04-01"), desktop: 73, mobile: 190 },
		{ date: new Date("2024-05-01"), desktop: 209, mobile: 130 },
		{ date: new Date("2024-06-01"), desktop: 214, mobile: 140 },
	];

	const chartConfig = $derived({
		desktop: {
			label: copy("Desktop", "桌面端"),
			color: "var(--primary)",
		},
		mobile: {
			label: copy("Mobile", "移动端"),
			color: "var(--primary)",
		},
	} satisfies Chart.ChartConfig);

	const isMobile = new IsMobile();

	let { item }: { item: Schema } = $props();

	let type = $derived(item.type);
	let status = $derived(item.status);
	let reviewer = $derived(item.reviewer);
</script>

<Drawer.Root direction={isMobile.current ? "bottom" : "right"}>
	<Drawer.Trigger>
		{#snippet child({ props })}
			<Button variant="link" class="w-fit px-0 text-start text-foreground" {...props}>
				{dashboardLabel(item.header)}
			</Button>
		{/snippet}
	</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header class="gap-1">
			<Drawer.Title>{dashboardLabel(item.header)}</Drawer.Title>
			<Drawer.Description
				>{copy(
					"Showing total visitors for the last 6 months",
					"显示最近 6 个月的访客总数"
				)}</Drawer.Description
			>
		</Drawer.Header>
		<div class="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
			{#if !isMobile.current}
				<Chart.Container config={chartConfig}>
					<AreaChart
						data={chartData}
						x="date"
						xScale={scaleUtc()}
						yDomain={[0, 600]}
						series={[
							{
								key: "mobile",
								label: copy("Mobile", "移动端"),
								color: chartConfig.mobile.color,
							},
							{
								key: "desktop",
								label: copy("Desktop", "桌面端"),
								color: chartConfig.desktop.color,
							},
						]}
						seriesLayout="stack"
						props={{
							area: {
								curve: curveNatural,
								fillOpacity: 0.4,
								line: { class: "stroke-1" },
								motion: "tween",
							},
							xAxis: {
								format: (v) => dateLabel(v, { month: "short" }),
							},
							yAxis: { ticks: [0, 300, 600] },
						}}
					>
						{#snippet tooltip()}
							<Chart.Tooltip
								labelFormatter={(v: Date) => {
									return dateLabel(v, {
										month: "long",
									});
								}}
								indicator="dot"
							/>
						{/snippet}
					</AreaChart>
				</Chart.Container>
				<Separator />
				<div class="grid gap-2">
					<div class="flex gap-2 leading-none font-medium">
						{copy("Trending up by 5.2% this month", "本月增长 5.2%")}
						<TrendingUpIcon class="size-4" />
					</div>
					<div class="text-muted-foreground">
						{copy(
							"Showing total visitors for the last 6 months. This is just some random text to test the layout. It spans multiple lines and should wrap around.",
							"这里显示最近 6 个月的访客总数。这段示例文字用于测试多行内容的布局和自动换行。"
						)}
					</div>
				</div>
				<Separator />
			{/if}
			<form class="flex flex-col gap-4">
				<div class="flex flex-col gap-3">
					<Label for="header">{copy("Header", "标题")}</Label>
					<Input id="header" value={dashboardLabel(item.header)} />
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div class="flex flex-col gap-3">
						<Label for="type">{copy("Type", "类型")}</Label>
						<Select.Root type="single" bind:value={type}>
							<Select.Trigger id="type" class="w-full">
								{dashboardLabel(type ?? "Select a type")}
							</Select.Trigger>
							<Select.Content>
								{#each ["Table of Contents", "Executive Summary", "Technical Approach", "Design", "Capabilities", "Focus Documents", "Narrative", "Cover Page"] as value (value)}
									<Select.Item {value} label={dashboardLabel(value)} />
								{/each}
							</Select.Content>
						</Select.Root>
					</div>
					<div class="flex flex-col gap-3">
						<Label for="status">{copy("Status", "状态")}</Label>
						<Select.Root type="single" bind:value={status}>
							<Select.Trigger id="status" class="w-full">
								{dashboardLabel(status ?? "Select a status")}
							</Select.Trigger>
							<Select.Content>
								{#each ["Done", "In Progress", "Not Started"] as value (value)}
									<Select.Item {value} label={dashboardLabel(value)} />
								{/each}
							</Select.Content>
						</Select.Root>
					</div>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div class="flex flex-col gap-3">
						<Label for="target">{copy("Target", "目标")}</Label>
						<Input id="target" value={item.target} />
					</div>
					<div class="flex flex-col gap-3">
						<Label for="limit">{copy("Limit", "上限")}</Label>
						<Input id="limit" value={item.limit} />
					</div>
				</div>
				<div class="flex flex-col gap-3">
					<Label for="reviewer">{copy("Reviewer", "审核人")}</Label>
					<Select.Root type="single" bind:value={reviewer}>
						<Select.Trigger id="reviewer" class="w-full">
							{dashboardLabel(reviewer ?? "Select a reviewer")}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="Eddie Lake">Eddie Lake</Select.Item>
							<Select.Item value="Jamik Tashpulatov">Jamik Tashpulatov</Select.Item>
							<Select.Item value="Emily Whalen">Emily Whalen</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>
			</form>
		</div>
		<Drawer.Footer>
			<Button>{copy("Submit", "提交")}</Button>
			<Drawer.Close>
				{#snippet child({ props })}
					<Button variant="outline" {...props}>{copy("Done", "完成")}</Button>
				{/snippet}
			</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
