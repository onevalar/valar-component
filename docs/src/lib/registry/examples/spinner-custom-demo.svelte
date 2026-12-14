<script lang="ts">
	import LoaderIcon from "@lucide/svelte/icons/loader";

	let { loading = "Loading" } = $props();
</script>

<div role="status" aria-label={loading} class="flex items-center gap-4">
	<LoaderIcon aria-hidden="true" class="size-4 motion-safe:animate-spin" />
	<span aria-hidden="true" class="flex gap-1">
		{#each [0, 1, 2] as i}
			<span
				class="size-1 rounded-full bg-current motion-safe:animate-bounce"
				style:animation-delay={`${i * 120}ms`}
			></span>
		{/each}
	</span>
	<span aria-hidden="true" class="grid grid-cols-5 gap-px">
		{#each Array(25) as _, i}
			<span
				class="size-[3px] rounded-full bg-current motion-safe:animate-pulse"
				style:animation-delay={`${(Math.floor(i / 5) + (i % 5)) * -160}ms`}
			></span>
		{/each}
	</span>
</div>
