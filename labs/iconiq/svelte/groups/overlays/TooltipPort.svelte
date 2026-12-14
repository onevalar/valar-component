<script lang="ts">
	import { Button, buttonVariants } from "@valar/svelte-ui/button";
	import * as Tooltip from "@valar/svelte-ui/tooltip";
	import { isReducedMotion, type Side } from "../../../groups/overlays/data";

	let {
		content,
		side = "top",
		delay = 0.15,
		label,
		onClick,
	}: {
		content: string;
		side?: Side;
		delay?: number;
		label: string;
		onClick?: () => void;
	} = $props();

	const normalized = $derived(content.trim());
	const delayMs = $derived(isReducedMotion() ? 0 : Math.max(0, Math.round(delay * 1000)));
</script>

{#if !normalized}
	<Button variant="outline" onclick={onClick}>{label}</Button>
{:else}
	<Tooltip.Provider delayDuration={delayMs}>
		<Tooltip.Root delay={delayMs}>
			<Tooltip.Trigger class={buttonVariants({ variant: "outline" })} onclick={onClick}>
				{label}
			</Tooltip.Trigger>
			<Tooltip.Content {side} sideOffset={8} arrowClasses="">
				{normalized}
			</Tooltip.Content>
		</Tooltip.Root>
	</Tooltip.Provider>
{/if}
