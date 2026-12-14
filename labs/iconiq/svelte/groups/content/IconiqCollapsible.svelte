<script lang="ts">
	import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/svelte-ui/collapsible";
	import type { Snippet } from "svelte";

	let {
		title,
		defaultOpen = false,
		disabled = false,
		onOpenChange,
		children,
	}: {
		title: string;
		defaultOpen?: boolean;
		disabled?: boolean;
		onOpenChange?: (open: boolean) => void;
		children?: Snippet;
	} = $props();

	let open = $state(false);
	let initialized = false;
	$effect.pre(() => {
		if (!initialized) {
			initialized = true;
			open = defaultOpen;
		}
	});
</script>

<Collapsible
	class="vc-col"
	{defaultOpen}
	{disabled}
	onOpenChange={(next) => {
		open = next;
		onOpenChange?.(next);
	}}
>
	<CollapsibleTrigger class="vc-col-trigger vc-focus">
		<span>{title}</span>
		<svg
			aria-hidden="true"
			class="vc-col-chevron"
			fill="none"
			stroke="currentColor"
			stroke-linecap="round"
			stroke-linejoin="round"
			stroke-width="2"
			viewBox="0 0 24 24"
		>
			<path d="m6 9 6 6 6-6" />
		</svg>
	</CollapsibleTrigger>
	<CollapsibleContent class="vc-col-panel" forceMount>
		<div class="vc-col-inner" inert={!open || undefined}>
			<div class="vc-col-body">{@render children?.()}</div>
		</div>
	</CollapsibleContent>
</Collapsible>
