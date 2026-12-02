<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Combobox } from "$lib/registry/ui/combobox/index.js";

	const defaultCopy = {
		chooseLabels: "Choose labels",
		searchLabels: "Search labels…",
		noMatchingLabels: "No matching labels.",
		clearLabels: "Clear labels",
		design: "Design",
		issueLabels: "Issue labels",
		accessibility: "Accessibility",
		archivedLabel: "Archived label",
		platform: "Platform",
		teamLabels: "Team labels",
		documentation: "Documentation",
		needsReviewFromACrossFunctional:
			"Needs review from a cross-functional partner before the next release",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const options = $derived([
		{ id: "design", label: copy.design, group: copy.issueLabels },
		{ id: "accessibility", label: copy.accessibility, group: copy.issueLabels, keywords: ["a11y"] },
		{ id: "archived", label: copy.archivedLabel, group: copy.issueLabels, disabled: true },
		{ id: "platform", label: copy.platform, group: copy.teamLabels },
		{ id: "docs", label: copy.documentation, group: copy.teamLabels },
		{
			id: "review",
			label: copy.needsReviewFromACrossFunctional,
			group: copy.teamLabels,
		},
	]);
	let value = $state<readonly string[]>(["design"]);
</script>

<Combobox
	label={copy.chooseLabels}
	placeholder={copy.searchLabels}
	empty={copy.noMatchingLabels}
	{options}
	bind:value
	multiple
>
	{#snippet footer()}
		<Button variant="ghost" size="sm" disabled={!value.length} onclick={() => (value = [])}>
			{copy.clearLabels}
		</Button>
	{/snippet}
</Combobox>
