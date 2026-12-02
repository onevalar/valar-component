<script lang="ts">
	import { AspectRatio } from "$lib/registry/ui/aspect-ratio/index.js";

	const defaultCopy = {
		placeholder: "Placeholder",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="w-full max-w-[12rem]">
	<AspectRatio ratio={1 / 1} class="rounded-lg bg-muted">
		<img
			src="/favicon.svg"
			alt={copy.placeholder}
			class="size-full rounded-lg object-cover grayscale dark:brightness-20"
		/>
	</AspectRatio>
</div>
