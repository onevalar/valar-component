<script lang="ts">
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import * as Alert from "$lib/registry/ui/alert/index.js";

	const defaultCopy = {
		accountUpdatedSuccessfully: "Account updated successfully",
		yourProfileInformationHasBeenSaved:
			"Your profile information has been saved. Changes will be reflected immediately.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Alert.Root class="max-w-md">
	<CircleCheckIcon />
	<Alert.Title>{copy.accountUpdatedSuccessfully}</Alert.Title>
	<Alert.Description>
		{copy.yourProfileInformationHasBeenSaved}
	</Alert.Description>
</Alert.Root>
