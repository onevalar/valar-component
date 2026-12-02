<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";

	let {
		subscriptionPlan = "Subscription Plan",
		lifetime29999 = "Lifetime ($299.99)",
		yearly9999Year = "Yearly ($99.99/year)",
		monthly999Month = "Monthly ($9.99/month)",
		yearlyAndLifetimePlansOfferSignificant = "Yearly and lifetime plans offer significant savings.",
	} = $props();
</script>

<Field.Set class="w-full max-w-xs">
	<Field.Legend variant="label">{subscriptionPlan}</Field.Legend>
	<Field.Description>{yearlyAndLifetimePlansOfferSignificant}</Field.Description>
	<RadioGroup.Root value="monthly">
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="monthly" id="plan-monthly" />
			<Field.Label for="plan-monthly" class="font-normal">{monthly999Month}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="yearly" id="plan-yearly" />
			<Field.Label for="plan-yearly" class="font-normal">{yearly9999Year}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="lifetime" id="plan-lifetime" />
			<Field.Label for="plan-lifetime" class="font-normal">{lifetime29999}</Field.Label>
		</Field.Field>
	</RadioGroup.Root>
</Field.Set>
