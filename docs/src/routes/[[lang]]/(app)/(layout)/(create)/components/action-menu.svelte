<script lang="ts">
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import * as Command from "$lib/registry/ui/command/index.js";
	import { getLocale, localizeHref, t } from "$lib/i18n/index.js";
	import { examples } from "$lib/registry/examples/create/index.js";
	import { ActionMenuContext, ActionMenuCtx } from "./action-menu-context.svelte.js";
	import { groupItemsByType } from "../lib/utils.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();

	const actionMenuCtx = ActionMenuCtx.set(new ActionMenuContext());

	const commandPaletteExamples = $derived(
		examples.filter((example) => !example.hideFromCommandPalette)
	);
	const groupedItems = $derived(groupItemsByType(commandPaletteExamples));

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === "p" && (e.metaKey || e.ctrlKey)) {
			e.preventDefault();
			e.stopPropagation();
			actionMenuCtx.open = !actionMenuCtx.open;
		}
	}

	function handleSelect(itemName: string) {
		goto(localizeHref(`/create/${itemName}${page.url.search}`, getLocale()));
		actionMenuCtx.open = false;
	}
</script>

<svelte:document onkeydown={handleKeydown} />

<Command.Dialog bind:open={actionMenuCtx.open} value={page.params.item} class="animate-none!">
	<Command.Input placeholder={t("create.search")} />
	<Command.List>
		<Command.Empty>{t("command.noResults")}</Command.Empty>
		<Command.Group>
			{#each groupedItems as group (group.type)}
				{#each group.items as item (item.name)}
					<Command.Item
						value={item.name}
						keywords={[page.data.createTitles?.[item.name] ?? item.title, item.title]}
						onSelect={() => handleSelect(item.name)}
						data-checked={page.params.item === item.name}
					>
						{page.data.createTitles?.[item.name] ?? item.title}
					</Command.Item>
				{/each}
			{/each}
		</Command.Group>
	</Command.List>
</Command.Dialog>
{@render children?.()}
