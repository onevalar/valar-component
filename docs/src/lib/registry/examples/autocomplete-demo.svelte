<script lang="ts">
	import { Autocomplete } from "$lib/registry/ui/autocomplete/index.js";
	let { label = "Enter a tag", hint = "Esc keeps your text", tags = ["Design", "Design archive", "Design system"] }: { label?: string; hint?: string; tags?: string[] } = $props();
	const options = $derived(tags.map((label, i) => ({ label, disabled: i === 1 })));
	let value = $state("");
</script>

<div class="min-h-48 w-full max-w-xs space-y-2 text-sm">
	<Autocomplete {label} {options} name="tag" bind:value />
	<output class="block truncate text-muted-foreground">{value || hint}</output>
</div>
