<script lang="ts">
	import { NumberDisplay } from "$lib/registry/ui/number-display/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let {
		projects = "Projects",
		rollingLabel = "Rolling",
		instant = "Instant",
		updates = "Updates",
	} = $props();
	let value = $state(999),
		rolling = $state(false),
		count = $state(0);
</script>

<section class="grid gap-3 rounded-lg border p-4 text-sm">
	{projects}
	<strong class="text-2xl"
		><NumberDisplay {value} {rolling} locale="en-US" onComplete={() => count++} /></strong
	>
	<div class="flex gap-2" dir="ltr">
		<Button variant="secondary" onclick={() => value--}>−1</Button>
		<Button variant="secondary" onclick={() => value++}>+1</Button>
		<Button
			variant="outline"
			aria-pressed={rolling}
			onclick={() => (rolling = !rolling)}>{rolling ? rollingLabel : instant}</Button
		>
	</div>
	<small>{updates}: {count}</small>
</section>
