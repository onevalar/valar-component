<script lang="ts">
	import { getLocale, t } from "$lib/i18n/index.js";

	const sizes = {
		authentication: [2968, 1600],
		dashboard: [2668, 2824],
		playground: [2968, 1730],
		tasks: [2968, 1582],
	} as const;

	let { example }: { example: keyof typeof sizes } = $props();
	const suffix = $derived(getLocale() === "zh" ? "-zh" : "");
	const alt = $derived(t(`examples.${example}`));
	const [width, height] = $derived(sizes[example]);
</script>

<div class="md:hidden">
	<img
		src={`/img/examples/${example}-light${suffix}.png`}
		{alt}
		{width}
		{height}
		class="block h-auto w-full dark:hidden"
	/>
	<img
		src={`/img/examples/${example}-dark${suffix}.png`}
		{alt}
		{width}
		{height}
		class="hidden h-auto w-full dark:block"
	/>
</div>
