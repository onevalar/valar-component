<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let value = $state(50);
</script>

<Example title="Controlled">
	<div class="flex w-full flex-col gap-4">
		<Progress aria-label={previewCopy("Upload progress", "上传进度")} {value} class="w-full" />
		<Slider
			aria-label={previewCopy("Adjust progress", "调整进度")}
			type="single"
			bind:value
			min={0}
			max={100}
			step={1}
		/>
	</div>
</Example>
