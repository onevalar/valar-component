<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let { hover = "Hover", addToLibrary = "Add to library" } = $props();
</script>

<Tooltip.Provider>
	<Tooltip.Root>
		<Tooltip.Trigger class={buttonVariants({ variant: "outline" })}>{hover}</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{addToLibrary}</p>
		</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
