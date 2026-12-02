<script lang="ts">
	let {
		inboxTriage = "Inbox triage",
		designReview = "Design review",
		apiContract = "API contract",
		qaPass = "QA pass",
		launchNotes = "Launch notes",
		metricsFollowUp = "Metrics follow-up",
		design = "Design",
		engineering = "Engineering",
		marketing = "Marketing",
		product = "Product",
		research = "Research",
		sales = "Sales",
		support = "Support",
		operations = "Operations",
	} = $props();

	const items = $derived([
		inboxTriage,
		designReview,
		apiContract,
		qaPass,
		launchNotes,
		metricsFollowUp,
	]);

	const tags = $derived([
		design,
		engineering,
		marketing,
		product,
		research,
		sales,
		support,
		operations,
	]);
</script>

{#snippet edgeItems()}
	<div class="flex flex-col gap-1.5 p-1.5">
		{#each items as item (item)}
			<div class="rounded-lg bg-muted px-3 py-2.5 text-sm">
				{item}
			</div>
		{/each}
	</div>
{/snippet}

{#snippet edgeTags()}
	<div class="flex w-max gap-1.5 p-1.5">
		{#each tags as tag (tag)}
			<div class="shrink-0 rounded-lg bg-muted px-3 py-2.5 text-sm">
				{tag}
			</div>
		{/each}
	</div>
{/snippet}

<div class="mx-auto flex max-w-xs min-w-0 flex-col gap-6">
	<div class="flex flex-col gap-3">
		<div class="overflow-hidden rounded-2xl border">
			<div class="no-scrollbar h-36 scroll-fade-t overflow-y-auto">
				{@render edgeItems()}
			</div>
		</div>
		<p class="text-center font-mono text-xs text-muted-foreground">scroll-fade-t</p>
	</div>
	<div class="flex flex-col gap-3">
		<div class="overflow-hidden rounded-2xl border">
			<div class="no-scrollbar h-36 scroll-fade-b overflow-y-auto">
				{@render edgeItems()}
			</div>
		</div>
		<p class="text-center font-mono text-xs text-muted-foreground">scroll-fade-b</p>
	</div>
	<div class="flex flex-col gap-3">
		<div class="overflow-hidden rounded-2xl border">
			<div class="no-scrollbar scroll-fade-s overflow-x-auto">
				{@render edgeTags()}
			</div>
		</div>
		<p class="text-center font-mono text-xs text-muted-foreground">scroll-fade-s</p>
	</div>
	<div class="flex flex-col gap-3">
		<div class="overflow-hidden rounded-2xl border">
			<div class="no-scrollbar scroll-fade-e overflow-x-auto">
				{@render edgeTags()}
			</div>
		</div>
		<p class="text-center font-mono text-xs text-muted-foreground">scroll-fade-e</p>
	</div>
</div>
