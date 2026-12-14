<script lang="ts">
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";

	let { importProgress = "Import progress", adjustImportProgress = "Adjust import progress" } =
		$props();

	let value = $state(50);
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<div class="flex items-center gap-3">
		<svg
			aria-hidden="true"
			viewBox="0 0 36 36"
			class="size-9 shrink-0 -rotate-90 fill-none stroke-current stroke-[3]"
		>
			<circle cx="18" cy="18" r="16" class="text-muted" />
			<circle cx="18" cy="18" r="16" pathLength="100" stroke-dasharray={`${value} 100`} />
		</svg>
		<Progress {value} aria-label={importProgress} />
		<span aria-hidden="true" class="text-xs tabular-nums">{value}%</span>
	</div>
	<Slider type="single" bind:value min={0} max={100} step={1} aria-label={adjustImportProgress} />
</div>
