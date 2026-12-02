<script lang="ts">
	import * as Pagination from "$lib/registry/ui/pagination/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<Pagination.Root aria-label={previewCopy("Pagination", "分页")} page={2} count={30} perPage={10}>
		{#snippet children({ pages, currentPage })}
			<Pagination.Content>
				<Pagination.Item>
					<Pagination.PrevButton
						label={previewCopy("Previous", "上一页")}
						aria-label={previewCopy("Previous page", "上一页")}
					/>
				</Pagination.Item>
				{#each pages as page (page.key)}
					{#if page.type === "ellipsis"}
						<Pagination.Item>
							<Pagination.Ellipsis label={previewCopy("More pages", "更多页")} />
						</Pagination.Item>
					{:else}
						<Pagination.Item>
							<Pagination.Link
								aria-label={previewCopy(`Page ${page.value}`, `第 ${page.value} 页`)}
								{page}
								isActive={currentPage === page.value}
							/>
						</Pagination.Item>
					{/if}
				{/each}
				<Pagination.Item>
					<Pagination.NextButton
						label={previewCopy("Next", "下一页")}
						aria-label={previewCopy("Next page", "下一页")}
					/>
				</Pagination.Item>
			</Pagination.Content>
		{/snippet}
	</Pagination.Root>
</Example>
