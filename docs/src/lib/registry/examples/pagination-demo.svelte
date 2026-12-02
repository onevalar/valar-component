<script lang="ts">
	import * as Pagination from "$lib/registry/ui/pagination/index.js";

	let {
		navigationLabel = "Pagination",
		previousLabel = "Previous",
		nextLabel = "Next",
		ellipsisLabel = "More pages",
		pageLabel = "Page {page}",
	} = $props();
</script>

<Pagination.Root aria-label={navigationLabel} count={30} perPage={10} page={2}>
	{#snippet children({ pages, currentPage })}
		<Pagination.Content>
			<Pagination.Item>
				<Pagination.Previous label={previousLabel} aria-label={previousLabel} />
			</Pagination.Item>
			{#each pages as page (page.key)}
				{#if page.type === "ellipsis"}
					<Pagination.Item>
						<Pagination.Ellipsis label={ellipsisLabel} />
					</Pagination.Item>
				{:else}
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
			<Pagination.Item>
				<Pagination.Ellipsis label={ellipsisLabel} />
			</Pagination.Item>
			<Pagination.Item>
				<Pagination.Next label={nextLabel} aria-label={nextLabel} />
			</Pagination.Item>
		</Pagination.Content>
	{/snippet}
</Pagination.Root>
