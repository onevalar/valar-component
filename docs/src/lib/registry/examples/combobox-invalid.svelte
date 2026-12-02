<script lang="ts">
	import { Combobox } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		requiredFramework: "Required framework",
		searchRequiredFramework: "Search required framework…",
		noMatchingFrameworks: "No matching frameworks.",
		chooseAFrameworkToContinue: "Choose a framework to continue.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const errorId = $props.id();
	const options = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"].map((label) => ({
		id: label,
		label,
	}));
	let value = $state<readonly string[]>([]);
</script>

<div class="grid justify-items-start gap-1.5">
	<Combobox
		label={copy.requiredFramework}
		placeholder={copy.searchRequiredFramework}
		empty={copy.noMatchingFrameworks}
		{options}
		bind:value
		triggerProps={{
			"aria-invalid": value.length === 0,
			"aria-describedby": value.length === 0 ? errorId : undefined,
		}}
	/>
	{#if value.length === 0}
		<p id={errorId} class="text-xs text-destructive">{copy.chooseAFrameworkToContinue}</p>
	{/if}
</div>
