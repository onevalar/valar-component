<script lang="ts">
	import EyeOffIcon from "@lucide/svelte/icons/eye-off";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		inputText = "Input",
		enterPassword = "Enter password",
		iconPositionedAtTheEnd = "Icon positioned at the end.",
	} = $props();
</script>

<Field.Field class="max-w-sm">
	<Field.Label for="inline-end-input">{inputText}</Field.Label>
	<InputGroup.Root>
		<InputGroup.Input id="inline-end-input" type="password" placeholder={enterPassword} />
		<InputGroup.Addon align="inline-end">
			<EyeOffIcon />
		</InputGroup.Addon>
	</InputGroup.Root>
	<Field.Description>{iconPositionedAtTheEnd}</Field.Description>
</Field.Field>
