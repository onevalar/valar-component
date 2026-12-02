<script lang="ts">
	import { untrack } from "svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Combobox, type ComboboxOption } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		findProject: "Find project",
		searchProjects: "Search projects…",
		noMatchingProjects: "No matching projects.",
		lookingUpProjects: "Looking up projects…",
		findProjectValue: "Find project: {value}",
		retryLookup: "Retry lookup",
		customerPortal: "Customer Portal",
		designSystems: "Design Systems",
		supportTools: "Support Tools",
		couldNotLoadProjects: "Could not load projects.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const projects = $derived([
		{ id: "portal", label: copy.customerPortal },
		{ id: "design", label: copy.designSystems },
		{ id: "support", label: copy.supportTools },
	]);
	let query = $state("");
	let open = $state(false);
	let retry = $state(0);
	let loading = $state(false);
	let error = $state("");
	let options = $state<ComboboxOption[]>(untrack(() => projects));
	let value = $state<readonly string[]>([]);
	const selected = $derived(projects.find((project) => project.id === value[0]));

	$effect(() => {
		if (!open) return;
		const text = query.trim().toLowerCase();
		const attempt = retry;
		loading = true;
		error = "";
		const timer = setTimeout(() => {
			if ((text === "support" || text === copy.supportTools.toLowerCase()) && attempt === 0) {
				error = copy.couldNotLoadProjects;
			} else {
				options = projects.filter((project) => project.label.toLowerCase().includes(text));
			}
			loading = false;
		}, 350);
		return () => clearTimeout(timer);
	});
</script>

<Combobox
	label={copy.findProject}
	placeholder={copy.searchProjects}
	empty={copy.noMatchingProjects}
	loadingLabel={copy.lookingUpProjects}
	{options}
	{loading}
	{error}
	bind:query
	bind:open
	bind:value
	filter={false}
	triggerProps={{
		"aria-label": selected
			? copy.findProjectValue.replace("{value}", () => String(selected.label))
			: copy.findProject,
	}}
>
	{#snippet children()}
		{selected?.label ?? copy.findProject}
	{/snippet}
	{#snippet footer()}
		{#if error}
			<Button variant="ghost" size="sm" onclick={() => (retry += 1)}>{copy.retryLookup}</Button>
		{/if}
	{/snippet}
</Combobox>
