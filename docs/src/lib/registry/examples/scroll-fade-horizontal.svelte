<script lang="ts">
	let {
		design = "Design",
		engineering = "Engineering",
		marketing = "Marketing",
		product = "Product",
		research = "Research",
		sales = "Sales",
		support = "Support",
		operations = "Operations",
		finance = "Finance",
		legal = "Legal",
		people = "People",
		security = "Security",
	} = $props();

	const tags = $derived([
		design,
		engineering,
		marketing,
		product,
		research,
		sales,
		support,
		operations,
		finance,
		legal,
		people,
		security,
	]);
</script>

<div class="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border">
	<div class="no-scrollbar scroll-fade-x overflow-x-auto">
		<div class="flex w-max gap-1.5 p-1.5">
			{#each tags as tag (tag)}
				<div class="shrink-0 rounded-lg bg-muted px-3 py-2.5 text-sm">
					{tag}
				</div>
			{/each}
		</div>
	</div>
</div>
