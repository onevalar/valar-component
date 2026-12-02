<script lang="ts">
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
</script>

<Card.Root>
	<Card.Header class="flex flex-col gap-3">
		<Breadcrumb.Root aria-label={previewCopy("Breadcrumb", "面包屑导航")}>
			<Breadcrumb.List>
				<Breadcrumb.Item>
					<Breadcrumb.Link href="#/">{previewCopy("Home", "首页")}</Breadcrumb.Link>
				</Breadcrumb.Item>
				<Breadcrumb.Separator />
				<Breadcrumb.Item>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Button size="icon-sm" variant="ghost" {...props}>
									<IconPlaceholder
										lucide="MoreHorizontalIcon"
										tabler="IconDots"
										hugeicons="MoreHorizontalCircle01Icon"
										phosphor="DotsThreeIcon"
										remixicon="RiMoreLine"
									/>
									<span class="sr-only">{previewCopy("Account options", "账户选项")}</span>
								</Button>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="start">
							<DropdownMenu.Group>
								<DropdownMenu.Item>{previewCopy("Profile", "个人资料")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Statements", "对账单")}</DropdownMenu.Item>
								<DropdownMenu.Item>{previewCopy("Documents", "文档")}</DropdownMenu.Item>
							</DropdownMenu.Group>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Breadcrumb.Item>
				<Breadcrumb.Separator />
				<Breadcrumb.Item>
					<Breadcrumb.Page>{previewCopy("Payments", "付款")}</Breadcrumb.Page>
				</Breadcrumb.Item>
			</Breadcrumb.List>
		</Breadcrumb.Root>
	</Card.Header>
	<Card.Content>
		<Item.Group>
			<Item.Root variant="muted">
				{#snippet child({ props })}
					<a href="#/" {...props}>
						<Item.Media variant="icon">
							<IconPlaceholder
								lucide="GaugeIcon"
								tabler="IconGauge"
								hugeicons="Settings01Icon"
								phosphor="GaugeIcon"
								remixicon="RiDashboardLine"
							/>
						</Item.Media>
						<Item.Content>
							<Item.Title>{previewCopy("Change transfer limit", "修改转账限额")}</Item.Title>
							<Item.Description
								>{previewCopy(
									"Adjust how much you can send from your balance.",
									"调整可从余额转出的金额。"
								)}</Item.Description
							>
						</Item.Content>
						<IconPlaceholder
							lucide="ChevronRightIcon"
							tabler="IconChevronRight"
							hugeicons="ArrowRight01Icon"
							phosphor="CaretRightIcon"
							remixicon="RiArrowRightSLine"
							class="size-4 shrink-0 text-muted-foreground"
						/>
					</a>
				{/snippet}
			</Item.Root>
			<Item.Root variant="muted">
				{#snippet child({ props })}
					<a href="#/" {...props}>
						<Item.Media variant="icon">
							<IconPlaceholder
								lucide="CalendarIcon"
								tabler="IconCalendar"
								hugeicons="Calendar03Icon"
								phosphor="CalendarIcon"
								remixicon="RiCalendarLine"
							/>
						</Item.Media>
						<Item.Content>
							<Item.Title>{previewCopy("Scheduled transfers", "预约转账")}</Item.Title>
							<Item.Description
								>{previewCopy(
									"Set up a transfer to send at a later date.",
									"设置未来某天执行的转账。"
								)}</Item.Description
							>
						</Item.Content>
						<IconPlaceholder
							lucide="ChevronRightIcon"
							tabler="IconChevronRight"
							hugeicons="ArrowRight01Icon"
							phosphor="CaretRightIcon"
							remixicon="RiArrowRightSLine"
							class="size-4 shrink-0 text-muted-foreground"
						/>
					</a>
				{/snippet}
			</Item.Root>
			<Item.Root variant="muted">
				{#snippet child({ props })}
					<a href="#/" {...props}>
						<Item.Media variant="icon">
							<IconPlaceholder
								lucide="RepeatIcon"
								tabler="IconRepeat"
								hugeicons="RepeatIcon"
								phosphor="RepeatIcon"
								remixicon="RiRepeatLine"
							/>
						</Item.Media>
						<Item.Content>
							<Item.Title>{previewCopy("Direct Debits", "直接扣款")}</Item.Title>
							<Item.Description
								>{previewCopy(
									"Set up and manage regular payments.",
									"设置和管理定期付款。"
								)}</Item.Description
							>
						</Item.Content>
						<IconPlaceholder
							lucide="ChevronRightIcon"
							tabler="IconChevronRight"
							hugeicons="ArrowRight01Icon"
							phosphor="CaretRightIcon"
							remixicon="RiArrowRightSLine"
							class="size-4 shrink-0 text-muted-foreground"
						/>
					</a>
				{/snippet}
			</Item.Root>
			<Item.Root variant="muted">
				{#snippet child({ props })}
					<a href="#/" {...props}>
						<Item.Media variant="icon">
							<IconPlaceholder
								lucide="RefreshCwIcon"
								tabler="IconRefresh"
								hugeicons="RepeatIcon"
								phosphor="ArrowsClockwiseIcon"
								remixicon="RiRefreshLine"
							/>
						</Item.Media>
						<Item.Content>
							<Item.Title>{previewCopy("Recurring card payments", "银行卡定期付款")}</Item.Title>
							<Item.Description
								>{previewCopy(
									"Manage your repeated card transactions.",
									"管理银行卡的周期性交易。"
								)}</Item.Description
							>
						</Item.Content>
						<IconPlaceholder
							lucide="ChevronRightIcon"
							tabler="IconChevronRight"
							hugeicons="ArrowRight01Icon"
							phosphor="CaretRightIcon"
							remixicon="RiArrowRightSLine"
							class="size-4 shrink-0 text-muted-foreground"
						/>
					</a>
				{/snippet}
			</Item.Root>
		</Item.Group>
	</Card.Content>
</Card.Root>
