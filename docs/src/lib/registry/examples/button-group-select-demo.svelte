<script lang="ts">
	import ArrowRight from "@lucide/svelte/icons/arrow-right";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		transfer = "Payment transfer",
		details = "Payment details",
		currencyLabel = "Currency:",
		usd = "US Dollar",
		euro = "Euro",
		pound = "British Pound",
		amount = "Amount",
		sendPayment = "Send payment",
		send = "Send",
	} = $props();
	const currencies = $derived([
		{
			value: "$",
			label: usd,
		},
		{
			value: "€",
			label: euro,
		},
		{
			value: "£",
			label: pound,
		},
	]);

	let currency = $state("$");
</script>

<ButtonGroup.Root aria-label={transfer}>
	<ButtonGroup.Root aria-label={details}>
		<Select.Root type="single" bind:value={currency}>
			<Select.Trigger aria-label="{currencyLabel} {currency}" class="font-mono">
				{currency}
			</Select.Trigger>
			<Select.Content align="start">
				<Select.Group>
					{#each currencies as currencyOption (currencyOption.value)}
						<Select.Item value={currencyOption.value}>
							{currencyOption.value}
							<span class="text-muted-foreground">{currencyOption.label}</span>
						</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
		<Input aria-label={amount} placeholder="10.00" pattern="[0-9]*" />
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={sendPayment}>
		<Button aria-label={send} size="icon" variant="outline">
			<ArrowRight />
		</Button>
	</ButtonGroup.Root>
</ButtonGroup.Root>
