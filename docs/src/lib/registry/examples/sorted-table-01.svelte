<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import {
		Table,
		TableHeader,
		TableBody,
		TableRow,
		TableHead,
		TableCell,
	} from "$lib/registry/ui/table/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let page = $state(0);
	let asc = $state(true);
	const projects = ["Atlas", "Orbit", "Nova", "Delta", "Echo"].map((name, i) => ({
		name,
		count: [12, 2, 31, 8, 4][i],
	}));
	const rows = $derived(
		[...projects]
			.sort((a, b) => (asc ? 1 : -1) * (a.count - b.count))
			.slice(page * 2, page * 2 + 2),
	);
</script>

<section class="mx-auto grid w-full min-w-0 max-w-md gap-3 p-3 text-sm">
	<Table>
		<TableHeader>
			<TableRow>
				<TableHead>{zh ? "项目" : "Project"}</TableHead><TableHead
					aria-sort={asc ? "ascending" : "descending"}
				>
					<Button
						variant="ghost"
						size="sm"
						onclick={() => {
							asc = !asc;
							page = 0;
						}}
					>
						{zh ? "任务" : "Issues"}
						{asc ? "↑" : "↓"}
					</Button>
				</TableHead>
			</TableRow>
		</TableHeader><TableBody>
			{#each rows as item (item.name)}<TableRow>
					<TableCell>{item.name}</TableCell><TableCell>{item.count}</TableCell>
				</TableRow>{/each}
		</TableBody>
	</Table>
	<div class="flex flex-wrap items-center justify-between gap-2">
		<Button
			size="sm"
			variant="outline"
			disabled={page === 0}
			onclick={() => {
				page = page - 1;
			}}
		>
			{zh ? "上一页" : "Back"}
		</Button>
		<span role="status">{page + 1} / 3</span>
		<Button
			size="sm"
			variant="outline"
			disabled={page === 2}
			onclick={() => {
				page = page + 1;
			}}
		>
			{zh ? "下一页" : "Next"}
		</Button>
	</div>
</section>
