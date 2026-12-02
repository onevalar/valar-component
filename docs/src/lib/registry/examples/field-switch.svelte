<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const defaultCopy = {
		multiFactorAuthentication: "Multi-factor authentication",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Field orientation="horizontal" class="w-fit">
	<Field.Label for="2fa">{copy.multiFactorAuthentication}</Field.Label>
	<Switch id="2fa" />
</Field.Field>
