<script lang="ts">
	import { t } from "$lib/i18n/index.js";
	import CheckIcon from "@tabler/icons-svelte/icons/check";
	import CopyIcon from "@tabler/icons-svelte/icons/copy";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		size = "icon-sm",
		code,
		...restProps
	}: ComponentProps<typeof Button> & { code: string } = $props();

	const clipboard = new UseClipboard();
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet child({ props })}
			<Button
				{size}
				variant="ghost"
				{...props}
				class={className}
				onclick={() => {
					clipboard.copy(code);
				}}
				{...restProps}
			>
				<span class="sr-only" data-llm-ignore>{t("docs.copy")}</span>
				{#if clipboard.copied}
					<CheckIcon />
				{:else}
					<CopyIcon />
				{/if}
			</Button>
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Content>{t("docs.copyCode")}</Tooltip.Content>
</Tooltip.Root>
