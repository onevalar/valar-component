<script lang="ts">
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";

	let { importProgress = "Import progress", adjustImportProgress = "Adjust import progress" } =
		$props();

	let value = $state(50);
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<Progress {value} aria-label={importProgress} />
	<Slider type="single" bind:value min={0} max={100} step={1} aria-label={adjustImportProgress} />
</div>
