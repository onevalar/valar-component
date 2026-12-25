<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import FullscreenIcon from "@lucide/svelte/icons/fullscreen";
	import MonitorIcon from "@lucide/svelte/icons/monitor";
	import RotateCcwIcon from "@lucide/svelte/icons/rotate-ccw";
	import SmartphoneIcon from "@lucide/svelte/icons/smartphone";
	import TabletIcon from "@lucide/svelte/icons/tablet";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";
	import { getCommand } from "$lib/package-manager.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { UserConfigContext } from "$lib/user-config.svelte.js";
	import { getLocale, localizeHref, t } from "$lib/i18n/index.js";
	import { BlockViewerContext } from "./block-viewer.svelte";

	const ctx = BlockViewerContext.get();
	const userConfig = UserConfigContext.get();

	const clipboard = new UseClipboard();

	const addCommand = $derived(
		getCommand(
			userConfig.current.packageManager,
			"execute",
			`@valar/svelte-cli add ${ctx.item.name}`
		)
	);

	const command = $derived(addCommand.command + " " + addCommand.args.join(" "));
</script>

<div class="hidden w-full items-center gap-2 ps-2 md:pe-6 lg:flex">
	<Tabs.Root bind:value={ctx.view} class="hidden lg:flex">
		<Tabs.List>
			<Tabs.Trigger value="preview" class="px-2.5 text-xs">{t("docs.preview")}</Tabs.Trigger>
			<Tabs.Trigger value="code" class="px-2.5 text-xs">{t("docs.code")}</Tabs.Trigger>
		</Tabs.List>
	</Tabs.Root>
	<Separator orientation="vertical" class="mx-2 data-vertical:h-4 data-vertical:self-auto" />
	<a
		href="#{ctx.item.name}"
		class="flex-1 text-center text-sm font-medium underline-offset-2 hover:underline md:flex-auto md:text-start"
	>
		{ctx.item.description?.replace(/\.$/, "")}
	</a>
	<div class="ms-auto flex items-center gap-2">
		<div class="flex h-8 items-center gap-1 rounded-lg border-[0.5px] border-border bg-muted p-[3px]">
			<ToggleGroup.Root
				type="single"
				appearance="toolbar"
				value="100"
				onValueChange={(value) => {
					if (ctx.resizablePaneRef) {
						ctx.resizablePaneRef.resize(parseInt(value));
					}
				}}
				class="gap-1"
			>
				<ToggleGroup.Item value="100" title={t("docs.desktop")}>
					<MonitorIcon />
				</ToggleGroup.Item>
				<ToggleGroup.Item value="60" title={t("docs.tablet")}>
					<TabletIcon />
				</ToggleGroup.Item>
				<ToggleGroup.Item value="30" title={t("docs.mobile")}>
					<SmartphoneIcon />
				</ToggleGroup.Item>
				<Separator orientation="vertical" class="data-vertical:h-4 data-vertical:self-auto" />
				<Button
					size="icon-xs"
					variant="ghost"
					title={t("common.openInNewTab")}
					href={localizeHref(`/view/${ctx.item.name}`, getLocale())}
					target="_blank"
				>
					<span class="sr-only">{t("common.openInNewTab")}</span>
					<FullscreenIcon />
				</Button>
				<Separator orientation="vertical" class="data-vertical:h-4 data-vertical:self-auto" />
				<Button
					size="icon-xs"
					variant="ghost"
					title={t("docs.refreshPreview")}
					onclick={() => {
						ctx.iframeKey = ctx.iframeKey + 1;
					}}
				>
					<RotateCcwIcon />
					<span class="sr-only">{t("docs.refreshPreview")}</span>
				</Button>
			</ToggleGroup.Root>
		</div>
		<Separator orientation="vertical" class="mx-1 data-vertical:h-4 data-vertical:self-auto" />
		<Button
			variant="outline"
			class="w-fit gap-1 px-2.5"
			size="sm"
			onclick={() => clipboard.copy(command)}
		>
			{#if clipboard.copied}
				<CheckIcon />
			{:else}
				<TerminalIcon />
			{/if}
			<span class="hidden lg:inline">{command}</span>
		</Button>
	</div>
</div>
