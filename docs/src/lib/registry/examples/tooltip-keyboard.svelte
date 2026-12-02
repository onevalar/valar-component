<script lang="ts">
	import SaveIcon from "@lucide/svelte/icons/save";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		saveChanges = "Save changes",
		noChangesSaved = "No changes saved",
		savedCount = "Saved {count}",
	} = $props();

	let saved = $state(0);
</script>

<div class="flex items-center gap-3">
	<Tooltip.Hint label={saveChanges} keys={["⇧", "S"]} side="top">
		{#snippet trigger({ props })}
			<Button
				{...props}
				variant="outline"
				size="icon-sm"
				aria-label={saveChanges}
				aria-keyshortcuts="Shift+S"
				onclick={() => (saved += 1)}
				onkeydown={(event) => {
					if (event.shiftKey && event.code === "KeyS" && !event.repeat) {
						event.preventDefault();
						saved += 1;
					}
				}}
			>
				<SaveIcon aria-hidden="true" />
			</Button>
		{/snippet}
	</Tooltip.Hint>
	<p class="text-sm text-muted-foreground" aria-live="polite">
		{saved ? savedCount.replace("{count}", () => String(saved)) : noChangesSaved}
	</p>
</div>
