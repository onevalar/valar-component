<script lang="ts">
	import type { Snippet } from "svelte";
	import { TYPOGRAPHY_VARIANT_META, type TypographyVariant } from "../../../groups/text/logic";

	let {
		variant = "paragraph-md",
		as,
		children,
	}: {
		variant?: TypographyVariant;
		as?: string;
		children?: Snippet;
	} = $props();

	const tag = $derived(as ?? TYPOGRAPHY_VARIANT_META[variant].element);
</script>

<svelte:element this={tag} class={`vt-typo vt-typo--${variant}`}>
	{@render children?.()}
</svelte:element>
