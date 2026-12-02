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
	import { documentLabel } from "./document-label.js";
	import type { Schema } from "./schemas.js";

	let { chinese = false, item }: { item: Schema } & { chinese?: boolean } = $props();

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
			label: chinese ? "桌面端" : "Desktop",
			color: "var(--primary)",
		},
		mobile: {
			label: chinese ? "移动端" : "Mobile",
			color: "var(--primary)",
		},
	} satisfies Chart.ChartConfig);

	const isMobile = new IsMobile();

	let type = $derived(item.type);
	let status = $derived(item.status);
	let reviewer = $derived(item.reviewer);
</script>

<Drawer.Root direction={isMobile.current ? "bottom" : "right"}>
	<Drawer.Trigger>
		{#snippet child({ props })}
			<!-- A text link aligned with the column title, so no button padding. -->
			<button
				type="button"
				class="w-fit rounded-sm text-start text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-1 focus-visible:ring-ring/50 focus-visible:ring-inset"
				{...props}
			>
				{documentLabel(item.header, chinese)}
			</button>
		{/snippet}
	</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header class="gap-1">
			<Drawer.Title>{documentLabel(item.header, chinese)}</Drawer.Title>
			<Drawer.Description
				>{chinese
					? "最近六个月的访客总数"
					: "Showing total visitors for the last 6 months"}</Drawer.Description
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
								label: chinese ? "移动端" : "Mobile",
								color: chartConfig.mobile.color,
							},
							{
								key: "desktop",
								label: chinese ? "桌面端" : "Desktop",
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
								format: (v) =>
									v.toLocaleDateString(chinese ? "zh-CN" : "en-US", { month: "short" }),
							},
							yAxis: { ticks: [0, 300, 600] },
						}}
					>
						{#snippet tooltip()}
							<Chart.Tooltip
								labelFormatter={(v: Date) => {
									return v.toLocaleDateString(chinese ? "zh-CN" : "en-US", {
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
						{chinese ? "本月增长 5.2%" : "Trending up by 5.2% this month"}
						<TrendingUpIcon class="size-4" />
					</div>
					<div class="text-muted-foreground">
						{chinese
							? "这里展示最近六个月的访客总数。这段示例文字用于检查多行内容是否正常换行。"
							: "Showing total visitors for the last 6 months. This is just some random text to test the layout. It spans multiple lines and should wrap around."}
					</div>
				</div>
				<Separator />
			{/if}
			<form class="flex flex-col gap-4">
				<div class="flex flex-col gap-3">
					<Label for="header">{chinese ? "标题" : "Header"}</Label>
					<Input id="header" value={documentLabel(item.header, chinese)} />
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div class="flex flex-col gap-3">
						<Label for="type">{chinese ? "类型" : "Type"}</Label>
						<Select.Root type="single" bind:value={type}>
							<Select.Trigger id="type" class="w-full">
								{type ? documentLabel(type, chinese) : chinese ? "选择类型" : "Select a type"}
							</Select.Trigger>
							<Select.Content>
								<Select.Item value="Table of Contents"
									>{chinese ? "目录" : "Table of Contents"}</Select.Item
								>
								<Select.Item value="Executive Summary"
									>{chinese ? "执行摘要" : "Executive Summary"}</Select.Item
								>
								<Select.Item value="Technical Approach"
									>{chinese ? "技术方案" : "Technical Approach"}</Select.Item
								>
								<Select.Item value="Design">{chinese ? "设计" : "Design"}</Select.Item>
								<Select.Item value="Capabilities">{chinese ? "功能" : "Capabilities"}</Select.Item>
								<Select.Item value="Focus Documents"
									>{chinese ? "重点文档" : "Focus Documents"}</Select.Item
								>
								<Select.Item value="Narrative">{chinese ? "正文" : "Narrative"}</Select.Item>
								<Select.Item value="Cover Page">{chinese ? "封面" : "Cover Page"}</Select.Item>
							</Select.Content>
						</Select.Root>
					</div>
					<div class="flex flex-col gap-3">
						<Label for="status">{chinese ? "状态" : "Status"}</Label>
						<Select.Root type="single" bind:value={status}>
							<Select.Trigger id="status" class="w-full">
								{status ? documentLabel(status, chinese) : chinese ? "选择状态" : "Select a status"}
							</Select.Trigger>
							<Select.Content>
								<Select.Item value="Done">{chinese ? "已完成" : "Done"}</Select.Item>
								<Select.Item value="In Progress">{chinese ? "进行中" : "In Progress"}</Select.Item>
								<Select.Item value="Not Started">{chinese ? "未开始" : "Not Started"}</Select.Item>
							</Select.Content>
						</Select.Root>
					</div>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div class="flex flex-col gap-3">
						<Label for="target">{chinese ? "目标" : "Target"}</Label>
						<Input id="target" value={item.target} />
					</div>
					<div class="flex flex-col gap-3">
						<Label for="limit">{chinese ? "上限" : "Limit"}</Label>
						<Input id="limit" value={item.limit} />
					</div>
				</div>
				<div class="flex flex-col gap-3">
					<Label for="reviewer">{chinese ? "审核人" : "Reviewer"}</Label>
					<Select.Root type="single" bind:value={reviewer}>
						<Select.Trigger id="reviewer" class="w-full">
							{reviewer
								? documentLabel(reviewer, chinese)
								: chinese
									? "选择审核人"
									: "Select a reviewer"}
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
			<Button>{chinese ? "提交" : "Submit"}</Button>
			<Drawer.Close>
				{#snippet child({ props })}
					<Button variant="outline" {...props}>{chinese ? "已完成" : "Done"}</Button>
				{/snippet}
			</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
