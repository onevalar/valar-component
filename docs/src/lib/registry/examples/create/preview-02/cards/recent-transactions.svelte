<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Table from "$lib/registry/ui/table/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Recent Transactions", "近期交易")}</Card.Title>
		<Card.Description
			>{previewCopy("Your latest account activity.", "查看账户最近的交易记录。")}</Card.Description
		>
		<Card.Action>
			<Button variant="outline" size="sm">{previewCopy("View All", "查看全部")}</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Table.Root>
			<Table.Body>
				<Table.Row>
					<Table.Cell class="w-10">
						<div class="flex size-10 items-center justify-center rounded-lg bg-muted">
							<IconPlaceholder
								class="size-4 shrink-0"
								lucide="CoffeeIcon"
								tabler="IconCoffee"
								hugeicons="CoffeeIcon"
								phosphor="CoffeeIcon"
								remixicon="RiCupLine"
							/>
						</div>
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="font-medium">Blue Bottle Coffee</span>
							<span class="text-sm text-muted-foreground"
								>{previewCopy("Food & Drink", "餐饮")}</span
							>
						</div>
					</Table.Cell>
					<Table.Cell class="text-sm text-muted-foreground"
						>{previewCopy("Today, 10:24 AM", "今天上午 10:24")}</Table.Cell
					>
					<Table.Cell class="text-right">
						<span class="text-sm font-semibold tabular-nums">-$6.50</span>
					</Table.Cell>
					<Table.Cell class="w-8">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDotsVertical"
											hugeicons="MoreVerticalCircle01Icon"
											phosphor="DotsThreeIcon"
											remixicon="RiMore2Line"
										/>
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item>{previewCopy("View details", "查看详情")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Add note", "添加备注")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Categorize", "设置分类")}</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>{previewCopy("Dispute", "提出异议")}</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell class="w-10">
						<div class="flex size-10 items-center justify-center rounded-lg bg-muted">
							<IconPlaceholder
								class="size-4 shrink-0"
								lucide="ShoppingCartIcon"
								tabler="IconShoppingCart"
								hugeicons="ShoppingCart01Icon"
								phosphor="ShoppingCartIcon"
								remixicon="RiShoppingCartLine"
							/>
						</div>
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="font-medium">Whole Foods Market</span>
							<span class="text-sm text-muted-foreground"
								>{previewCopy("Groceries", "日用杂货")}</span
							>
						</div>
					</Table.Cell>
					<Table.Cell class="text-sm text-muted-foreground"
						>{previewCopy("Yesterday", "昨天")}</Table.Cell
					>
					<Table.Cell class="text-right">
						<span class="text-sm font-semibold tabular-nums">-$142.30</span>
					</Table.Cell>
					<Table.Cell class="w-8">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDotsVertical"
											hugeicons="MoreVerticalCircle01Icon"
											phosphor="DotsThreeIcon"
											remixicon="RiMore2Line"
										/>
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item>{previewCopy("View details", "查看详情")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Add note", "添加备注")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Categorize", "设置分类")}</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>{previewCopy("Dispute", "提出异议")}</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell class="w-10">
						<div class="flex size-10 items-center justify-center rounded-lg bg-muted">
							<IconPlaceholder
								class="size-4 shrink-0"
								lucide="WalletIcon"
								tabler="IconWallet"
								hugeicons="Wallet01Icon"
								phosphor="WalletIcon"
								remixicon="RiWalletLine"
							/>
						</div>
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="font-medium">{previewCopy("Stripe Payout", "Stripe 入账")}</span>
							<span class="text-sm text-muted-foreground">{previewCopy("Income", "收入")}</span>
						</div>
					</Table.Cell>
					<Table.Cell class="text-sm text-muted-foreground"
						>{previewCopy("Oct 12", "10 月 12 日")}</Table.Cell
					>
					<Table.Cell class="text-right">
						<span class="text-sm font-semibold text-chart-2 tabular-nums">+$4,200.00</span>
					</Table.Cell>
					<Table.Cell class="w-8">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDotsVertical"
											hugeicons="MoreVerticalCircle01Icon"
											phosphor="DotsThreeIcon"
											remixicon="RiMore2Line"
										/>
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item>{previewCopy("View details", "查看详情")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Add note", "添加备注")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Categorize", "设置分类")}</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>{previewCopy("Dispute", "提出异议")}</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell class="w-10">
						<div class="flex size-10 items-center justify-center rounded-lg bg-muted">
							<IconPlaceholder
								class="size-4 shrink-0"
								lucide="CarIcon"
								tabler="IconCar"
								hugeicons="Car01Icon"
								phosphor="CarIcon"
								remixicon="RiCarLine"
							/>
						</div>
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="font-medium">Uber Technologies</span>
							<span class="text-sm text-muted-foreground">{previewCopy("Transport", "交通")}</span>
						</div>
					</Table.Cell>
					<Table.Cell class="text-sm text-muted-foreground"
						>{previewCopy("Oct 11", "10 月 11 日")}</Table.Cell
					>
					<Table.Cell class="text-right">
						<span class="text-sm font-semibold tabular-nums">-$24.10</span>
					</Table.Cell>
					<Table.Cell class="w-8">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDotsVertical"
											hugeicons="MoreVerticalCircle01Icon"
											phosphor="DotsThreeIcon"
											remixicon="RiMore2Line"
										/>
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item>{previewCopy("View details", "查看详情")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Add note", "添加备注")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Categorize", "设置分类")}</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>{previewCopy("Dispute", "提出异议")}</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell class="w-10">
						<div class="flex size-10 items-center justify-center rounded-lg bg-muted">
							<IconPlaceholder
								class="size-4 shrink-0"
								lucide="TvIcon"
								tabler="IconDeviceTv"
								hugeicons="Tv01Icon"
								phosphor="TelevisionIcon"
								remixicon="RiTvLine"
							/>
						</div>
					</Table.Cell>
					<Table.Cell>
						<div class="flex flex-col">
							<span class="font-medium">{previewCopy("Netflix Subscription", "Netflix 订阅")}</span>
							<span class="text-sm text-muted-foreground"
								>{previewCopy("Entertainment", "娱乐")}</span
							>
						</div>
					</Table.Cell>
					<Table.Cell class="text-sm text-muted-foreground"
						>{previewCopy("Oct 10", "10 月 10 日")}</Table.Cell
					>
					<Table.Cell class="text-right">
						<span class="text-sm font-semibold tabular-nums">-$19.99</span>
					</Table.Cell>
					<Table.Cell class="w-8">
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props })}
									<Button variant="ghost" size="icon-sm" {...props}>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDotsVertical"
											hugeicons="MoreVerticalCircle01Icon"
											phosphor="DotsThreeIcon"
											remixicon="RiMore2Line"
										/>
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item>{previewCopy("View details", "查看详情")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Add note", "添加备注")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Categorize", "设置分类")}</DropdownMenu.Item>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>{previewCopy("Dispute", "提出异议")}</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</Table.Cell>
				</Table.Row>
			</Table.Body>
		</Table.Root>
	</Card.Content>
</Card.Root>
