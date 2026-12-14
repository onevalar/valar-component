<script lang="ts">
	import { getInitials, type TestimonialEntry } from "../../../groups/content/data";

	let {
		items,
		blur = 4,
		dimOpacity = 0.25,
		onActiveChange,
	}: {
		items: TestimonialEntry[];
		blur?: number;
		dimOpacity?: number;
		onActiveChange?: (index: number | null) => void;
	} = $props();
</script>

<p class="vc-wall" style={`--vc-test-blur:${blur}px;--vc-test-dim:${dimOpacity}`}>
	{#each items as item, i (item.id)}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<span
			class="vc-quote vc-focus"
			data-tone={i % 2 === 0 ? "strong" : "muted"}
			onblur={() => onActiveChange?.(null)}
			onfocus={() => onActiveChange?.(i)}
			onmouseenter={() => onActiveChange?.(i)}
			onmouseleave={() => onActiveChange?.(null)}
			tabindex={0}
		>
			{#if item.avatar}
				<img alt="" class="vc-avatar-img" src={item.avatar} />
			{:else}
				<span aria-hidden="true" class="vc-avatar-fallback">{getInitials(item.name)}</span>
			{/if}
			{item.quote}<span class="vc-attrib-anchor"
				><span class="vc-attrib"
					><span class="vc-attrib-name">{item.name}</span><span class="vc-attrib-title"
						>{item.title}</span
					></span
				></span
			>{" "}
		</span>
	{/each}
</p>
