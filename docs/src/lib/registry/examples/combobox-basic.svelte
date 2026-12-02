<script lang="ts">
	import { Combobox } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		selectAFramework: "Select a framework",
		searchFrameworks: "Search frameworks…",
		noMatchingFrameworks: "No matching frameworks.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const options = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"].map((label) => ({
		id: label,
		label,
	}));
</script>

<Combobox
	label={copy.selectAFramework}
	placeholder={copy.searchFrameworks}
	empty={copy.noMatchingFrameworks}
	{options}
/>
