<script lang="ts">
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<Slider
		aria-label={previewCopy("Value", "数值")}
		type="single"
		value={50}
		max={100}
		step={1}
		disabled
	/>
</Example>
