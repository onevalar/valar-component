<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
</script>

<div class="grid grid-cols-2 gap-(--gap)">
	<Card.Root>
		<Card.Header>
			<Card.Title>{previewCopy("Savings Targets", "储蓄目标")}</Card.Title>
			<Card.Description
				>{previewCopy("Active milestones for 2024", "2024 年进行中的目标")}</Card.Description
			>
			<Card.Action>
				<Button variant="outline" size="sm">{previewCopy("New Goal", "新建目标")}</Button>
			</Card.Action>
		</Card.Header>
		<Card.Content>
			<Item.Group class="gap-3">
				<Item.Root variant="muted" class="flex-col items-stretch">
					<Item.Content class="gap-3">
						<Item.Description
							class="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase"
						>
							{previewCopy("Retirement", "退休储蓄")}
						</Item.Description>
						<span class="text-3xl font-semibold tabular-nums">$420,000</span>
						<Progress value={65} />
					</Item.Content>
					<Item.Footer>
						<span class="text-sm text-muted-foreground"
							>{previewCopy("65% achieved", "已完成 65%")}</span
						>
						<span class="text-sm font-medium tabular-nums">$273,000</span>
					</Item.Footer>
				</Item.Root>
				<Item.Root variant="muted" class="flex-col items-stretch">
					<Item.Content class="gap-3">
						<Item.Description
							class="cn-font-heading text-xs font-medium tracking-wider text-muted-foreground uppercase"
						>
							{previewCopy("Real Estate", "房产")}
						</Item.Description>
						<span class="text-3xl font-semibold tabular-nums">$85,000</span>
						<Progress value={32} />
					</Item.Content>
					<Item.Footer>
						<span class="text-sm text-muted-foreground"
							>{previewCopy("32% achieved", "已完成 32%")}</span
						>
						<span class="text-sm font-medium tabular-nums">$27,200</span>
					</Item.Footer>
				</Item.Root>
			</Item.Group>
		</Card.Content>
		<Card.Footer>
			<Card.Description class="text-center">
				{previewCopy("You have not met your targets for this year.", "你尚未达到今年的储蓄目标。")}
			</Card.Description>
		</Card.Footer>
	</Card.Root>
	<Card.Root>
		<Card.Header>
			<Card.Title>{previewCopy("Buy Investment", "买入投资产品")}</Card.Title>
		</Card.Header>
		<Card.Content class="flex flex-1 flex-col gap-3">
			<Field.Group class="flex-1">
				<Field.Field>
					<Field.Label for="invest-amount"
						>{previewCopy("Amount to Invest", "投资金额")}</Field.Label
					>
					<InputGroup.Root>
						<InputGroup.Addon>
							<InputGroup.Text>$</InputGroup.Text>
						</InputGroup.Addon>
						<InputGroup.Input id="invest-amount" value="1,000.00" />
					</InputGroup.Root>
				</Field.Field>
				<Field.Field>
					<Field.Label for="invest-type">{previewCopy("Order Type", "订单类型")}</Field.Label>
					<NativeSelect.Root id="invest-type" value="market">
						<NativeSelect.Option value="market"
							>{previewCopy("Market Order", "市价单")}</NativeSelect.Option
						>
						<NativeSelect.Option value="limit"
							>{previewCopy("Limit Order", "限价单")}</NativeSelect.Option
						>
						<NativeSelect.Option value="stop"
							>{previewCopy("Stop Order", "止损单")}</NativeSelect.Option
						>
					</NativeSelect.Root>
					<Field.Description
						>{previewCopy(
							"Market orders execute at the current price.",
							"市价单按当前市场价格成交。"
						)}</Field.Description
					>
				</Field.Field>
				<div class="flex flex-col gap-2">
					<div class="flex items-center justify-between">
						<span class="text-sm text-muted-foreground"
							>{previewCopy("Estimated Shares", "预计份额")}</span
						>
						<span class="text-sm font-semibold tabular-nums">1.95</span>
					</div>
					<div class="flex items-center justify-between">
						<span class="text-sm text-muted-foreground"
							>{previewCopy("Buying Power", "可用购买力")}</span
						>
						<span class="text-sm font-semibold tabular-nums">$12,450.00</span>
					</div>
				</div>
			</Field.Group>
		</Card.Content>
		<Card.Footer class="flex-col gap-3">
			<Button class="w-full">{previewCopy("Review Order", "核对订单")}</Button>
			<Card.Description class="text-center">
				{previewCopy(
					"Trades are typically executed within minutes during market hours.",
					"在交易时段内，交易通常会在几分钟内执行。"
				)}
			</Card.Description>
		</Card.Footer>
	</Card.Root>
</div>
