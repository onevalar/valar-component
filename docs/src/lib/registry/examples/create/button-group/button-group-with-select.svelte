<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { ButtonGroup } from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const currencyItems = [
		{ label: "$", value: "$" },
		{ label: "€", value: "€" },
		{ label: "£", value: "£" },
	];

	let currency = $state(currencyItems[0].value);
	const currencyLabel = $derived(
		currencyItems.find((item) => item.value === currency)?.label ?? "$"
	);
</script>

<Example title="With Select">
	<Field.Field>
		<Label for="amount">{previewCopy("Amount", "金额")}</Label>
		<ButtonGroup>
			<Select.Root type="single" bind:value={currency}>
				<Select.Trigger aria-label={previewCopy("Currency", "币种")}>
					{currencyLabel}
				</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each currencyItems as item (item.value)}
							<Select.Item value={item.value} label={item.label}>
								{item.label}
							</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
			<Input id="amount" placeholder={previewCopy("Enter amount to send", "输入汇款金额")} />
			<Button aria-label={previewCopy("Send amount", "汇款")} variant="outline">
				<IconPlaceholder
					lucide="ArrowRightIcon"
					tabler="IconArrowRight"
					hugeicons="ArrowRight01Icon"
					phosphor="ArrowRightIcon"
					remixicon="RiArrowRightLine"
				/>
			</Button>
		</ButtonGroup>
	</Field.Field>
</Example>
