<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Custom Colors" class="max-w-fit">
	<div class="flex flex-wrap gap-2">
		<Badge class="bg-chart-2 text-primary-foreground dark:text-foreground"
			>{previewCopy("Chart 2", "图表 2")}</Badge
		>
		<Badge class="bg-chart-3 text-primary-foreground dark:text-foreground"
			>{previewCopy("Chart 3", "图表 3")}</Badge
		>
		<Badge class="bg-chart-4 text-primary-foreground dark:text-foreground"
			>{previewCopy("Chart 4", "图表 4")}</Badge
		>
		<Badge class="bg-chart-5 text-primary-foreground dark:text-foreground"
			>{previewCopy("Chart 5", "图表 5")}</Badge
		>
		<Badge class="bg-primary/10 text-primary">{previewCopy("Primary", "主要")}</Badge>
		<Badge class="bg-chart-2/10 text-chart-2">{previewCopy("Chart 2", "图表 2")}</Badge>
		<Badge class="bg-muted text-muted-foreground">{previewCopy("Muted", "弱化")}</Badge>
		<Badge class="bg-destructive/10 text-destructive"
			>{previewCopy("Destructive", "危险操作")}</Badge
		>
	</div>
</Example>
