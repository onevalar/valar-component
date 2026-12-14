<script lang="ts">
	import {
		Accordion,
		AccordionContent,
		AccordionItem,
		AccordionTrigger,
	} from "@valar/svelte-ui/accordion";
	import type { AccordionEntry } from "../../../groups/content/data";

	let {
		items,
		multiple = false,
		variant = "default",
		defaultOpen = [],
		onValueChange,
	}: {
		items: AccordionEntry[];
		multiple?: boolean;
		variant?: "default" | "quiet";
		defaultOpen?: string[];
		onValueChange?: (openIds: string[]) => void;
	} = $props();
</script>

{#snippet itemList()}
	{#each items as item (item.id)}
		<AccordionItem class="vc-acc-item" value={item.id}>
			<AccordionTrigger class="vc-acc-trigger vc-focus">
				{#if variant === "quiet"}
					<span aria-hidden="true" class="vc-acc-glyph"></span>
				{/if}
				<span>{item.title}</span>
				{#if variant === "default"}
					<span aria-hidden="true" class="vc-acc-plus"></span>
				{/if}
			</AccordionTrigger>
			<AccordionContent class="vc-acc-copy">{item.content}</AccordionContent>
		</AccordionItem>
	{/each}
{/snippet}

{#if multiple}
	<Accordion
		class="vc-acc"
		data-variant={variant}
		defaultValue={defaultOpen}
		onValueChange={(next) => onValueChange?.(next)}
		type="multiple"
	>
		{@render itemList()}
	</Accordion>
{:else}
	<Accordion
		class="vc-acc"
		data-variant={variant}
		defaultValue={defaultOpen[0] ?? ""}
		onValueChange={(next) => onValueChange?.(next ? [next] : [])}
		type="single"
	>
		{@render itemList()}
	</Accordion>
{/if}
