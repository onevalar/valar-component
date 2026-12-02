<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Vertical">
	<div class="flex h-5 items-center gap-4 text-sm">
		<div>{previewCopy("Blog", "博客")}</div>
		<Separator orientation="vertical" />
		<div>{previewCopy("Docs", "文档")}</div>
		<Separator orientation="vertical" />
		<div>{previewCopy("Source", "源码")}</div>
	</div>
</Example>
