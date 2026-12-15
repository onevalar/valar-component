<script lang="ts">
	import { ContributionGraph } from "$lib/registry/ui/contribution-graph/index.js";
	let { locale = "en" } = $props();
	let result = $state("");

	const sampleData = [
		{ date: "2024-01-03", count: 2, level: 1 as const },
		{ date: "2024-01-05", count: 5, level: 2 as const },
		{ date: "2024-01-09", count: 4, level: 2 as const },
		{ date: "2024-01-11", count: 7, level: 3 as const },
		{ date: "2024-01-14", count: 2, level: 1 as const },
		{ date: "2024-01-17", count: 9, level: 4 as const },
		{ date: "2024-01-19", count: 5, level: 2 as const },
		{ date: "2024-01-23", count: 3, level: 1 as const },
		{ date: "2024-01-25", count: 8, level: 4 as const },
		{ date: "2024-01-28", count: 4, level: 2 as const },
		{ date: "2024-02-01", count: 6, level: 3 as const },
		{ date: "2024-02-04", count: 2, level: 1 as const },
		{ date: "2024-02-07", count: 7, level: 3 as const },
		{ date: "2024-02-10", count: 4, level: 2 as const },
		{ date: "2024-02-13", count: 9, level: 4 as const },
		{ date: "2024-02-16", count: 5, level: 2 as const },
		{ date: "2024-02-20", count: 3, level: 1 as const },
		{ date: "2024-02-22", count: 7, level: 3 as const },
		{ date: "2024-02-26", count: 6, level: 3 as const },
		{ date: "2024-02-28", count: 3, level: 2 as const },
		{ date: "2024-03-02", count: 5, level: 2 as const },
		{ date: "2024-03-05", count: 8, level: 4 as const },
		{ date: "2024-03-08", count: 4, level: 2 as const },
		{ date: "2024-03-12", count: 6, level: 3 as const },
		{ date: "2024-03-15", count: 2, level: 1 as const },
		{ date: "2024-03-19", count: 9, level: 4 as const },
		{ date: "2024-03-22", count: 5, level: 2 as const },
		{ date: "2024-03-26", count: 7, level: 3 as const },
		{ date: "2024-03-31", count: 8, level: 4 as const },
	];
</script>

<div class="w-fit max-w-full text-sm">
	<ContributionGraph
		{locale}
		data={sampleData}
		onSelect={(value) => (result = value.date)}
	/>
	{#if result}
		<output class="mt-2 block text-xs text-muted-foreground tabular-nums">{result}</output>
	{/if}
</div>
