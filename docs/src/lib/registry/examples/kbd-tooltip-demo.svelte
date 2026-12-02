<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { showDisplayOptions = "Show display options", displayOptions = "Display options" } =
		$props();

	let expanded = $state(false);

	function toggleOptions() {
		expanded = !expanded;
	}
</script>

<Tooltip.Hint label={showDisplayOptions} keys={["⇧", "V"]}>
	{#snippet trigger({ props })}
		<Button
			variant="outline"
			{...props}
			aria-pressed={expanded}
			aria-keyshortcuts="Shift+V"
			onclick={toggleOptions}
			onkeydown={(event) => {
				if (event.shiftKey && event.code === "KeyV" && !event.repeat) {
					event.preventDefault();
					toggleOptions();
				}
			}}
		>
			{displayOptions}
		</Button>
	{/snippet}
</Tooltip.Hint>
