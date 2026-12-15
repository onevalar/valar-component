<script lang="ts">
	import { CollapsiblePanel } from "@ui-sdk/svelte/collapsible";
	import { cn, type WithoutChild } from "$lib/utils.js";
	import type { Collapsible as CollapsiblePrimitive } from "bits-ui";
	import { styleToString } from "svelte-toolbelt";

	let {
		ref = $bindable(null),
		class: className,
		style,
		forceMount,
		hiddenUntilFound,
		children,
		...restProps
	}: WithoutChild<CollapsiblePrimitive.ContentProps> = $props();
</script>

<CollapsiblePanel
	keepMounted={forceMount}
	{hiddenUntilFound}
	style={style && typeof style === "object" ? styleToString(style) : style}
	data-slot="trace-collapsible-content"
	class="cn-trace-collapsible-content h-[var(--collapsible-panel-height)] min-w-0 overflow-hidden transition-[height] duration-200 ease-out motion-reduce:transition-none data-[starting-style]:h-0 data-[ending-style]:h-0"
	{...restProps}
>
	{#snippet render({ props, state })}
		<div
			{...props}
			bind:this={ref}
			data-slot="trace-collapsible-content"
			hidden={props.hidden === "until-found" ? "until-found" : !forceMount && (props.hidden === "" || props.hidden === true)}
			data-state={state.open ? "open" : "closed"}
		>
			<div
				data-slot="trace-collapsible-content-inner"
				class={cn("cn-trace-collapsible-content-inner min-w-0 wrap-break-word text-muted-foreground", className)}
			>
				{@render children?.()}
			</div>
		</div>
	{/snippet}
</CollapsiblePanel>
