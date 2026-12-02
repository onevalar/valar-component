<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { AspectRatio } from "$lib/registry/ui/aspect-ratio/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="21:9" class="items-center justify-center">
	<AspectRatio ratio={21 / 9} class="rounded-lg bg-muted">
		<img
			src="/favicon.svg"
			alt={previewCopy("Valar preview", "Valar 预览")}
			class="h-full w-full rounded-lg object-cover grayscale dark:brightness-20"
		/>
	</AspectRatio>
</Example>
