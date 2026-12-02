<script lang="ts">
	import { Combobox } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		frameworkUnavailable: "Framework unavailable",
		searchFrameworks: "Search frameworks…",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Combobox
	label={copy.frameworkUnavailable}
	placeholder={copy.searchFrameworks}
	options={[]}
	disabled
/>
