<script lang="ts">
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Multiple Thumbs">
	<Slider
		thumbLabels={[
			previewCopy("First value", "第一个数值"),
			previewCopy("Second value", "第二个数值"),
			previewCopy("Third value", "第三个数值"),
		]}
		type="multiple"
		value={[10, 20, 70]}
		max={100}
		step={10}
	/>
</Example>
