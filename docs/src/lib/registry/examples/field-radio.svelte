<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";

	const defaultCopy = {
		subscriptionPlan: "Subscription Plan",
		yearlyAndLifetimePlansOfferSignificant: "Yearly and lifetime plans offer significant savings.",
		monthly999Month: "Monthly ($9.99/month)",
		yearly9999Year: "Yearly ($99.99/year)",
		lifetime29999: "Lifetime ($299.99)",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let plan = $state("monthly");
</script>

<Field.Set class="w-full max-w-xs">
	<Field.Legend variant="label">{copy.subscriptionPlan}</Field.Legend>
	<Field.Description>{copy.yearlyAndLifetimePlansOfferSignificant}</Field.Description>
	<RadioGroup.Root bind:value={plan}>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="monthly" id="plan-monthly" />
			<Field.Label for="plan-monthly" class="font-normal">{copy.monthly999Month}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="yearly" id="plan-yearly" />
			<Field.Label for="plan-yearly" class="font-normal">{copy.yearly9999Year}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="lifetime" id="plan-lifetime" />
			<Field.Label for="plan-lifetime" class="font-normal">{copy.lifetime29999}</Field.Label>
		</Field.Field>
	</RadioGroup.Root>
</Field.Set>
