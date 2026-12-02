<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In List">
	<div class="flex w-full max-w-sm flex-col gap-2 text-sm">
		<dl class="flex items-center justify-between">
			<dt>{previewCopy("Item 1", "项目 1")}</dt>
			<dd class="text-muted-foreground">{previewCopy("Value 1", "值 1")}</dd>
		</dl>
		<Separator />
		<dl class="flex items-center justify-between">
			<dt>{previewCopy("Item 2", "项目 2")}</dt>
			<dd class="text-muted-foreground">{previewCopy("Value 2", "值 2")}</dd>
		</dl>
		<Separator />
		<dl class="flex items-center justify-between">
			<dt>{previewCopy("Item 3", "项目 3")}</dt>
			<dd class="text-muted-foreground">{previewCopy("Value 3", "值 3")}</dd>
		</dl>
	</div>
</Example>
