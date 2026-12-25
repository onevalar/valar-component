<script lang="ts">
	import { t } from "$lib/i18n/index.js";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import CheckIcon from "@tabler/icons-svelte/icons/check";
	import CopyIcon from "@tabler/icons-svelte/icons/copy";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";
	import { getCommand, PACKAGE_MANAGERS, type PackageManager } from "$lib/package-manager.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { UserConfigContext } from "$lib/user-config.svelte.js";
	import { cn } from "$lib/utils.js";
	import type { Command } from "package-manager-detector";

	const {
		type,
		command,
	}: {
		type: Command | "create";
		command: string | string[];
	} = $props();

	const userConfig = UserConfigContext.get();

	function getCommandText(agent: PackageManager) {
		const cmd = getCommand(agent, type, command);
		return `${cmd.command} ${cmd.args.join(" ")}`.trim();
	}

	const commandText = $derived(getCommandText(userConfig.current.packageManager));

	const clipboard = new UseClipboard();
</script>

<figure data-rehype-pretty-code-figure>
	<div class="overflow-x-auto">
		<Tabs.Root
			bind:value={
				() => userConfig.current.packageManager,
				(v) => {
					userConfig.setConfig({ packageManager: v });
				}
			}
			class="gap-0"
		>
			<div class="flex items-center gap-2 border-b-[0.5px] border-border py-1.5 ps-3 pe-12">
				<div class="flex size-4 shrink-0 items-center justify-center rounded-[1px] bg-foreground opacity-70">
					<TerminalIcon class="size-3 text-code" />
				</div>
				<Tabs.List data-llm-ignore>
					{#each PACKAGE_MANAGERS as pm (pm)}
						<Tabs.Trigger value={pm} class="px-2 font-mono text-xs">
							{pm}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>
			</div>
			<div class="no-scrollbar overflow-x-auto">
				{#each PACKAGE_MANAGERS as pm (pm)}
					<Tabs.Content
						value={pm}
						class="mt-0 px-4 py-3.5"
						data-llm-ignore={pm === "yarn" || pm === "yarn@berry" ? "" : undefined}
					>
						{#snippet child({ props })}
							{@const { hidden, class: className, ...rest } = props}
							<div {...rest} class={cn(className as string, (hidden as boolean) && "hidden")}>
								<pre><code class="font-mono text-sm leading-none" data-language="bash"
										>{getCommandText(pm)}</code
									></pre>
							</div>
						{/snippet}
					</Tabs.Content>
				{/each}
			</div>
		</Tabs.Root>
		<Tooltip.Root disableCloseOnTriggerClick>
			<Tooltip.Trigger onclick={() => clipboard.copy(commandText)}>
				{#snippet child({ props })}
					<Button
						{...props}
						data-slot="copy-button"
						size="icon-sm"
						variant="ghost"
						class="absolute end-2 top-2 z-10 opacity-70 hover:opacity-100 focus-visible:opacity-100"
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
			<Tooltip.Content>
				{clipboard.copied ? "Copied" : "Copy to Clipboard"}
			</Tooltip.Content>
		</Tooltip.Root>
	</div>
</figure>
