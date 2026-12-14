<script lang="ts">
	import { WheelPicker } from "$lib/registry/ui/wheel-picker/index.js";
	let { label = "Reminder time", changes = "Changes" } = $props();
	const options = Array.from({ length: 13 }, (_, i) => ({
		label: `${String(i + 7).padStart(2, "0")}:00`,
		value: String(i + 7),
		disabled: [0, 4, 12].includes(i),
	}));
	let value = $state("12");
	let count = $state(0);
</script>

<div class="grid w-full max-w-xs gap-3 text-sm">
	<h3>{label}</h3>
	<WheelPicker {label} {options} name="hour" bind:value onValueCommit={() => count++} />
	<output>{value}:00 · {changes}: {count}</output>
</div>
