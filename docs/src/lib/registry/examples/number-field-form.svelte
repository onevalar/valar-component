<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { NumberField } from "$lib/registry/ui/number-field/index.js";

	let {
		submit = "Submit",
		reset = "Reset",
		notSubmitted = "Not submitted",
		try123456 = "Try 1.234,56 €",
		amountRequired = "Amount (required)",
		decrementLabel = "Decrease",
		incrementLabel = "Increase",
		invalidMessage = "Enter a valid number.",
	} = $props();

	let result = $state<string>();
</script>

<form
	class="grid w-full max-w-sm gap-4"
	onsubmit={(event) => {
		event.preventDefault();
		result = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
	}}
>
	<label for="number-amount" class="text-sm font-medium">{amountRequired}</label>
	<NumberField
		{decrementLabel}
		{incrementLabel}
		{invalidMessage}
		id="number-amount"
		name="amount"
		required
		min={0}
		max={10000}
		step={0.01}
		locale="de-DE"
		formatOptions={{ style: "currency", currency: "EUR" }}
		placeholder={try123456}
	/>
	<div class="flex gap-2">
		<Button type="submit">{submit}</Button><Button type="reset" variant="outline">{reset}</Button>
	</div>
	<output class="text-sm break-all text-muted-foreground">{result ?? notSubmitted}</output>
</form>
