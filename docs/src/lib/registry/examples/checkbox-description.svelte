<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";

	const defaultCopy = {
		acceptTermsAndConditions: "Accept terms and conditions",
		byClickingThisCheckboxYouAgree:
			"By clicking this checkbox, you agree to the terms and conditions.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Group class="mx-auto w-72">
	<Field.Field orientation="horizontal">
		<Checkbox id="terms-checkbox-desc" name="terms-checkbox-desc" checked />
		<Field.Content>
			<Field.Label for="terms-checkbox-desc">{copy.acceptTermsAndConditions}</Field.Label>
			<Field.Description>
				{copy.byClickingThisCheckboxYouAgree}
			</Field.Description>
		</Field.Content>
	</Field.Field>
</Field.Group>
