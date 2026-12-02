<script lang="ts">
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		darkModeIsNowAvailable: "Dark mode is now available",
		enableItUnderYourProfileSettings: "Enable it under your profile settings to get started.",
		enable: "Enable",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Alert.Root class="max-w-md">
	<Alert.Title>{copy.darkModeIsNowAvailable}</Alert.Title>
	<Alert.Description>{copy.enableItUnderYourProfileSettings}</Alert.Description>
	<Alert.Action>
		<Button size="xs" variant="default">{copy.enable}</Button>
	</Alert.Action>
</Alert.Root>
