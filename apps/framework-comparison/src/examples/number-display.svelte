<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { NumberDisplay } from "@valar/svelte-ui/number-display";
	let { chinese = false } = $props();
	let value = $state(999),
		rolling = $state(false),
		count = $state(0);
</script>

<section class="grid gap-3 rounded-lg border p-4 text-sm">
	{chinese ? "项目" : "Projects"}
	<strong class="text-2xl"
		><NumberDisplay {value} {rolling} locale="en-US" onComplete={() => count++} /></strong
	>
	<div class="flex gap-2" dir="ltr">
		<Button variant="secondary" onclick={() => value--}>−1</Button>
		<Button variant="secondary" onclick={() => value++}>+1</Button>
		<Button
			variant="outline"
			aria-pressed={rolling}
			onclick={() => (rolling = !rolling)}
			>{rolling ? (chinese ? "滚动" : "Rolling") : chinese ? "即时" : "Instant"}</Button
		>
	</div>
	<small>{chinese ? "更新次数" : "Updates"}: {count}</small>
</section>
