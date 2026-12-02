<script lang="ts">
	import * as Pagination from "$lib/registry/ui/pagination/index.js";

	let { navigationLabel = "Pagination", pageLabel = "Page {page}" } = $props();
</script>

<Pagination.Root aria-label={navigationLabel} count={50} perPage={10} page={2}>
	{#snippet children({ pages, currentPage })}
		<Pagination.Content>
			{#each pages as page (page.key)}
				{#if page.type === "page"}
					<Pagination.Item>
						<Pagination.Link
							aria-label={pageLabel.replace("{page}", String(page.value))}
							{page}
							isActive={currentPage === page.value}
						>
							{page.value}
						</Pagination.Link>
					</Pagination.Item>
				{/if}
			{/each}
		</Pagination.Content>
	{/snippet}
</Pagination.Root>
