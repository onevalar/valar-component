<script lang="ts">
	import * as Pagination from "$lib/registry/ui/pagination/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Simple">
	<Pagination.Root aria-label={previewCopy("Pagination", "分页")} page={2} count={50} perPage={10}>
		{#snippet children({ pages, currentPage })}
			<Pagination.Content>
				{#each pages as page (page.key)}
					<Pagination.Item>
						{#if page.type === "ellipsis"}
							<Pagination.Ellipsis label={previewCopy("More pages", "更多页")} />
						{:else}
							<Pagination.Link
								aria-label={previewCopy(`Page ${page.value}`, `第 ${page.value} 页`)}
								{page}
								isActive={currentPage === page.value}
							/>
						{/if}
					</Pagination.Item>
				{/each}
			</Pagination.Content>
		{/snippet}
	</Pagination.Root>
</Example>
