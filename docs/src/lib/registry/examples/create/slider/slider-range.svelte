<script lang="ts">
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Range">
	<Slider
		thumbLabels={[previewCopy("Minimum", "最小值"), previewCopy("Maximum", "最大值")]}
		type="multiple"
		value={[25, 50]}
		max={100}
		step={5}
	/>
</Example>
