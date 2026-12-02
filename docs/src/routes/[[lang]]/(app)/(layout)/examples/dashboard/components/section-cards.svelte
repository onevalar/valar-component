<script lang="ts">
	import TrendingDownIcon from "@tabler/icons-svelte/icons/trending-down";
	import TrendingUpIcon from "@tabler/icons-svelte/icons/trending-up";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { copy, numberLabel } from "../../copy.js";
</script>

<div
	class="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4"
>
	<Card.Root class="@container/card">
		<Card.Header>
			<Card.Description>{copy("Total Revenue", "总收入")}</Card.Description>
			<Card.Title class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
				{numberLabel(1250, { style: "currency", currency: "USD" })}
			</Card.Title>
			<Card.Action>
				<Badge variant="outline">
					<TrendingUpIcon />
					{numberLabel(0.125, {
						style: "percent",
						maximumFractionDigits: 1,
						signDisplay: "always",
					})}
				</Badge>
			</Card.Action>
		</Card.Header>
		<Card.Footer class="flex-col items-start gap-1.5 text-sm">
			<div class="line-clamp-1 flex gap-2 font-medium">
				{copy("Trending up this month", "本月呈上升趋势")}
				<TrendingUpIcon class="size-4" />
			</div>
			<div class="text-muted-foreground">
				{copy("Visitors for the last 6 months", "最近 6 个月的访客数")}
			</div>
		</Card.Footer>
	</Card.Root>
	<Card.Root class="@container/card">
		<Card.Header>
			<Card.Description>{copy("New Customers", "新增客户")}</Card.Description>
			<Card.Title class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
				{numberLabel(1234)}
			</Card.Title>
			<Card.Action>
				<Badge variant="outline">
					<TrendingDownIcon />
					{numberLabel(-0.2, { style: "percent", maximumFractionDigits: 1 })}
				</Badge>
			</Card.Action>
		</Card.Header>
		<Card.Footer class="flex-col items-start gap-1.5 text-sm">
			<div class="line-clamp-1 flex gap-2 font-medium">
				{copy("Down 20% this period", "本期下降 20%")}
				<TrendingDownIcon class="size-4" />
			</div>
			<div class="text-muted-foreground">
				{copy("Acquisition needs attention", "需关注新客获取情况")}
			</div>
		</Card.Footer>
	</Card.Root>
	<Card.Root class="@container/card">
		<Card.Header>
			<Card.Description>{copy("Active Accounts", "活跃账户")}</Card.Description>
			<Card.Title class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
				{numberLabel(45678)}
			</Card.Title>
			<Card.Action>
				<Badge variant="outline">
					<TrendingUpIcon />
					{numberLabel(0.125, {
						style: "percent",
						maximumFractionDigits: 1,
						signDisplay: "always",
					})}
				</Badge>
			</Card.Action>
		</Card.Header>
		<Card.Footer class="flex-col items-start gap-1.5 text-sm">
			<div class="line-clamp-1 flex gap-2 font-medium">
				{copy("Strong user retention", "用户留存表现良好")}
				<TrendingUpIcon class="size-4" />
			</div>
			<div class="text-muted-foreground">
				{copy("Engagement exceed targets", "用户参与度超出目标")}
			</div>
		</Card.Footer>
	</Card.Root>
	<Card.Root class="@container/card">
		<Card.Header>
			<Card.Description>{copy("Growth Rate", "增长率")}</Card.Description>
			<Card.Title class="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
				{numberLabel(0.045, { style: "percent", maximumFractionDigits: 1 })}
			</Card.Title>
			<Card.Action>
				<Badge variant="outline">
					<TrendingUpIcon />
					{numberLabel(0.045, {
						style: "percent",
						maximumFractionDigits: 1,
						signDisplay: "always",
					})}
				</Badge>
			</Card.Action>
		</Card.Header>
		<Card.Footer class="flex-col items-start gap-1.5 text-sm">
			<div class="line-clamp-1 flex gap-2 font-medium">
				{copy("Steady performance increase", "表现稳步提升")}
				<TrendingUpIcon class="size-4" />
			</div>
			<div class="text-muted-foreground">{copy("Meets growth projections", "符合增长预期")}</div>
		</Card.Footer>
	</Card.Root>
</div>
