<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";

	const FROM_ACCOUNTS = [
		{
			get label() {
				return previewCopy(
					"Main Checking (··8402) — $12,450.00",
					"主要活期账户（··8402）— $12,450.00"
				);
			},
			value: "checking",
		},
		{
			get label() {
				return previewCopy("Business (··7731) — $8,920.00", "企业账户（··7731）— $8,920.00");
			},
			value: "business",
		},
	] as const;

	const TO_ACCOUNTS = [
		{
			get label() {
				return previewCopy(
					"High Yield Savings (··1192) — $42,100.00",
					"高收益储蓄账户（··1192）— $42,100.00"
				);
			},
			value: "savings",
		},
		{
			get label() {
				return previewCopy("Investment (··3349) — $18,200.00", "投资账户（··3349）— $18,200.00");
			},
			value: "investment",
		},
	] as const;

	let fromAccount = $state<string>("checking");
	let toAccount = $state<string>("savings");
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Transfer Funds", "账户转账")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Move money between your connected accounts.",
				"在已关联的账户之间转账。"
			)}</Card.Description
		>
		<Card.Action>
			<Button
				aria-label={previewCopy("Close", "关闭")}
				variant="ghost"
				size="icon-sm"
				class="bg-muted"
			>
				<IconPlaceholder
					lucide="XIcon"
					tabler="IconX"
					hugeicons="Cancel01Icon"
					phosphor="XIcon"
					remixicon="RiCloseLine"
				/>
			</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="transfer-amount"
					>{previewCopy("Amount to Transfer", "转账金额")}</Field.Label
				>
				<InputGroup.Root>
					<InputGroup.Addon>
						<InputGroup.Text>$</InputGroup.Text>
					</InputGroup.Addon>
					<InputGroup.Input id="transfer-amount" value="1,200.00" />
				</InputGroup.Root>
			</Field.Field>
			<Field.Field>
				<Field.Label for="from-account">{previewCopy("From Account", "转出账户")}</Field.Label>
				<Select.Root type="single" bind:value={fromAccount}>
					<Select.Trigger id="from-account" class="w-full">
						{FROM_ACCOUNTS.find((a) => a.value === fromAccount)?.label}
					</Select.Trigger>
					<Select.Content>
						<Select.Group>
							{#each FROM_ACCOUNTS as item (item.value)}
								<Select.Item value={item.value}>{item.label}</Select.Item>
							{/each}
						</Select.Group>
					</Select.Content>
				</Select.Root>
			</Field.Field>
			<Field.Field>
				<Field.Label for="to-account">{previewCopy("To Account", "转入账户")}</Field.Label>
				<Select.Root type="single" bind:value={toAccount}>
					<Select.Trigger id="to-account" class="w-full">
						{TO_ACCOUNTS.find((a) => a.value === toAccount)?.label}
					</Select.Trigger>
					<Select.Content>
						<Select.Group>
							{#each TO_ACCOUNTS as item (item.value)}
								<Select.Item value={item.value}>{item.label}</Select.Item>
							{/each}
						</Select.Group>
					</Select.Content>
				</Select.Root>
			</Field.Field>
			<Item.Root variant="muted" class="flex-col items-stretch">
				<Item.Content class="gap-3">
					<div class="flex items-center justify-between">
						<span class="text-sm text-muted-foreground"
							>{previewCopy("Estimated arrival", "预计到账时间")}</span
						>
						<span class="text-sm font-medium"
							>{previewCopy("Today, Apr 14", "今天，4 月 14 日")}</span
						>
					</div>
					<Separator />
					<div class="flex items-center justify-between">
						<span class="text-sm text-muted-foreground"
							>{previewCopy("Transaction fee", "交易手续费")}</span
						>
						<span class="text-sm font-medium tabular-nums">$0.00</span>
					</div>
					<Separator />
					<div class="flex items-center justify-between">
						<span class="text-sm font-medium">{previewCopy("Total amount", "总金额")}</span>
						<span class="text-sm font-semibold tabular-nums">$1,200.00</span>
					</div>
				</Item.Content>
			</Item.Root>
		</Field.Group>
	</Card.Content>
	<Card.Footer>
		<Button class="w-full">{previewCopy("Confirm Transfer", "确认转账")}</Button>
	</Card.Footer>
</Card.Root>
