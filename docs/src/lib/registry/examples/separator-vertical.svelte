<script lang="ts">
	import { Separator } from "$lib/registry/ui/separator/index.js";

	let { blog = "Blog", docs = "Docs", source = "Source" } = $props();
</script>

<div class="flex h-5 items-center gap-4 text-sm">
	<div>{blog}</div>
	<Separator orientation="vertical" />
	<div>{docs}</div>
	<Separator orientation="vertical" />
	<div>{source}</div>
</div>
