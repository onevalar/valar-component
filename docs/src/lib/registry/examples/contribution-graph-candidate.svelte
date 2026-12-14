<script lang="ts">
	import { ContributionGraph } from "$lib/registry/ui/contribution-graph/index.js";
	let { locale = "en" } = $props();
	let result = $state("");
</script>

<div class="w-full max-w-sm text-sm">
	<ContributionGraph
		{locale}
		data={[
			{ date: "2024-02-28", count: 3, level: 2 },
			{ date: "2024-03-31", count: 8, level: 4 },
		]}
		onSelect={(value) => (result = value.date)}
	/><output>{result}</output>
</div>
