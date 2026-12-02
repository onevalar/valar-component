<script lang="ts">
	import { Slider } from "$lib/registry/ui/slider/index.js";

	let {
		firstLevel = "First level",
		secondLevel = "Second level",
		thirdLevel = "Third level",
	} = $props();

	let value = $state([10, 20, 70]);
</script>

<Slider
	type="multiple"
	thumbLabels={[firstLevel, secondLevel, thirdLevel]}
	bind:value
	max={100}
	step={10}
	class="mx-auto w-full max-w-xs"
/>
