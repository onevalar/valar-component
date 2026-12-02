<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";

	const defaultCopy = {
		primary: "Primary",
		chart2: "Chart 2",
		muted: "Muted",
		destructive: "Destructive",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex flex-wrap gap-2">
	<Badge class="bg-primary/10 text-primary">{copy.primary}</Badge>
	<Badge class="bg-chart-2/10 text-chart-2">{copy.chart2}</Badge>
	<Badge class="bg-muted text-muted-foreground">{copy.muted}</Badge>
	<Badge class="bg-destructive/10 text-destructive">{copy.destructive}</Badge>
</div>
