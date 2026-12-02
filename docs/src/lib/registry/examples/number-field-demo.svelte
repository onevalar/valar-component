<script lang="ts">
	import { NumberField } from "$lib/registry/ui/number-field/index.js";

	let {
		empty = "empty",
		currentValues = "Current values:",
		quantityText = "Quantity",
		decimal22 = "Decimal (−2 … 2)",
		keepTheSignAndDecimalPoint = "Keep the sign and decimal point while editing. On blur, round to the nearest 0.1.",
		decrementLabel = "Decrease",
		incrementLabel = "Increase",
		invalidMessage = "Enter a valid number.",
		locale = "en-US",
	} = $props();

	let quantity = $state<number | undefined>(3);
	let decimal = $state<number | undefined>(0.3);
</script>

<div class="grid w-full max-w-sm gap-6">
	<div class="grid gap-2">
		<label for="number-quantity" class="text-sm font-medium">{quantityText}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-quantity"
			bind:value={quantity}
			min={0}
			max={20}
		/>
	</div>
	<div class="grid gap-2">
		<label for="number-decimal" class="text-sm font-medium">{decimal22}</label>
		<NumberField
			{decrementLabel}
			{incrementLabel}
			{invalidMessage}
			{locale}
			id="number-decimal"
			bind:value={decimal}
			min={-2}
			max={2}
			step={0.1}
			aria-describedby="number-hint"
		/>
		<p id="number-hint" class="text-xs text-muted-foreground">
			{keepTheSignAndDecimalPoint}
		</p>
	</div>
	<p class="text-sm text-muted-foreground" aria-live="polite">
		{currentValues}
		{quantity ?? empty} / {decimal ?? empty}
	</p>
</div>
