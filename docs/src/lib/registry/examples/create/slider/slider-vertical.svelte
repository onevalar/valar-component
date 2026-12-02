<script lang="ts">
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Vertical">
	<div class="flex items-center gap-6">
		<Slider
			aria-label={previewCopy("First value", "第一个数值")}
			type="single"
			value={50}
			max={100}
			step={1}
			orientation="vertical"
			class="h-40"
		/>
		<Slider
			aria-label={previewCopy("Second value", "第二个数值")}
			type="single"
			value={25}
			max={100}
			step={1}
			orientation="vertical"
			class="h-40"
		/>
	</div>
</Example>
