<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const defaultCopy = {
		addressInformation: "Address Information",
		weNeedYourAddressToDeliver: "We need your address to deliver your order.",
		streetAddress: "Street Address",
		label123MainSt: "123 Main St",
		city: "City",
		newYork: "New York",
		postalCode: "Postal Code",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Set class="w-full max-w-sm">
	<Field.Legend>{copy.addressInformation}</Field.Legend>
	<Field.Description>{copy.weNeedYourAddressToDeliver}</Field.Description>
	<Field.Group>
		<Field.Field>
			<Field.Label for="street">{copy.streetAddress}</Field.Label>
			<Input id="street" type="text" placeholder={copy.label123MainSt} />
		</Field.Field>
		<div class="grid grid-cols-2 gap-4">
			<Field.Field>
				<Field.Label for="city">{copy.city}</Field.Label>
				<Input id="city" type="text" placeholder={copy.newYork} />
			</Field.Field>
			<Field.Field>
				<Field.Label for="zip">{copy.postalCode}</Field.Label>
				<Input id="zip" type="text" placeholder="90502" />
			</Field.Field>
		</div>
	</Field.Group>
</Field.Set>
