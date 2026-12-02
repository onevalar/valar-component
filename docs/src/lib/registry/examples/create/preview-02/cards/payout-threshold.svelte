<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	const CURRENCIES = [
		{
			get label() {
				return previewCopy("USD — United States Dollar", "USD — 美元");
			},
			value: "usd",
		},
		{
			get label() {
				return previewCopy("EUR — Euro", "EUR — 欧元");
			},
			value: "eur",
		},
		{
			get label() {
				return previewCopy("GBP — British Pound", "GBP — 英镑");
			},
			value: "gbp",
		},
		{
			get label() {
				return previewCopy("JPY — Japanese Yen", "JPY — 日元");
			},
			value: "jpy",
		},
	] as const;

	let amount = $state([3000]);
	let currency = $state<string>("usd");
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Payout Threshold", "最低付款额度")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Set the minimum balance required before a payout is triggered.",
				"设置触发付款所需的最低余额。"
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
				<Field.Label for="preferred-currency"
					>{previewCopy("Preferred Currency", "首选货币")}</Field.Label
				>
				<Select.Root type="single" bind:value={currency}>
					<Select.Trigger id="preferred-currency" class="w-full">
						{CURRENCIES.find((c) => c.value === currency)?.label}
					</Select.Trigger>
					<Select.Content>
						<Select.Group>
							{#each CURRENCIES as item (item.value)}
								<Select.Item value={item.value}>{item.label}</Select.Item>
							{/each}
						</Select.Group>
					</Select.Content>
				</Select.Root>
			</Field.Field>
			<Field.Field>
				<div class="flex items-baseline justify-between">
					<Field.Label for="min-payout"
						>{previewCopy("Minimum Payout Amount", "最低付款金额")}</Field.Label
					>
					<span class="text-2xl font-semibold tabular-nums">
						${amount[0].toFixed(2)}
					</span>
				</div>
				<Slider
					type="multiple"
					id="min-payout"
					bind:value={amount}
					min={50}
					max={10000}
					step={50}
				/>
				<div class="flex items-center justify-between">
					<Field.Description>{previewCopy("$50 (MIN)", "$50（最低）")}</Field.Description>
					<Field.Description>{previewCopy("$10,000 (MAX)", "$10,000（最高）")}</Field.Description>
				</div>
			</Field.Field>
			<Field.Field>
				<Field.Label for="payout-notes">{previewCopy("Notes", "备注")}</Field.Label>
				<Textarea
					id="payout-notes"
					placeholder={previewCopy(
						"Add any notes for this payout configuration...",
						"为此付款设置添加备注…"
					)}
					class="min-h-[100px]"
				/>
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer>
		<Button class="w-full">{previewCopy("Save Threshold", "保存最低额度")}</Button>
	</Card.Footer>
</Card.Root>
