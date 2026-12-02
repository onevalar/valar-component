<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	const defaultCopy = {
		acceptTermsAndConditions: "Accept terms and conditions",
		byClickingThisCheckboxYouAgree: "By clicking this checkbox, you agree to the terms.",
		enableNotifications: "Enable notifications",
		youCanEnableOrDisableNotifications: "You can enable or disable notifications at any time.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Group class="max-w-sm">
	<Field.Field orientation="horizontal">
		<Checkbox id="terms-checkbox" name="terms-checkbox" />
		<Label for="terms-checkbox">{copy.acceptTermsAndConditions}</Label>
	</Field.Field>
	<Field.Field orientation="horizontal">
		<Checkbox id="terms-checkbox-2" name="terms-checkbox-2" checked />
		<Field.Content>
			<Field.Label for="terms-checkbox-2">{copy.acceptTermsAndConditions}</Field.Label>
			<Field.Description>{copy.byClickingThisCheckboxYouAgree}</Field.Description>
		</Field.Content>
	</Field.Field>
	<Field.Field orientation="horizontal" data-disabled>
		<Checkbox id="toggle-checkbox" name="toggle-checkbox" disabled />
		<Field.Label for="toggle-checkbox">{copy.enableNotifications}</Field.Label>
	</Field.Field>
	<Field.Label>
		<Field.Field orientation="horizontal">
			<Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
			<Field.Content>
				<Field.Title>{copy.enableNotifications}</Field.Title>
				<Field.Description>{copy.youCanEnableOrDisableNotifications}</Field.Description>
			</Field.Content>
		</Field.Field>
	</Field.Label>
</Field.Group>
