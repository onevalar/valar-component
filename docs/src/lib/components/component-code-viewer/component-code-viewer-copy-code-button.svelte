<script lang="ts">
	import CheckIcon from "@tabler/icons-svelte/icons/check";
	import CopyIcon from "@tabler/icons-svelte/icons/copy";
	import { t } from "$lib/i18n/index.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import { ComponentCodeViewerContext } from "./component-code-viewer.svelte";
	import type { ComponentProps } from "svelte";

	let { class: className }: ComponentProps<typeof Button> = $props();

	const ctx = ComponentCodeViewerContext.get();
	const clipboard = new UseClipboard();
</script>

{#if ctx.activeFileCodeToCopy}
	<Button
		onclick={() => {
			clipboard.copy(ctx.activeFileCodeToCopy);
		}}
		aria-label={t("docs.copy")}
		size="icon-sm"
		class={cn("me-2 shrink-0", className)}
		variant="ghost"
	>
		{#if clipboard.copied}
			<CheckIcon />
		{:else}
			<CopyIcon />
		{/if}
	</Button>
{/if}
