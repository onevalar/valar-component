<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import CodeIcon from "@lucide/svelte/icons/code";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import EyeIcon from "@lucide/svelte/icons/eye";
	import MonitorIcon from "@lucide/svelte/icons/monitor";
	import SmartphoneIcon from "@lucide/svelte/icons/smartphone";
	import { onDestroy } from "svelte";
	import { getLocale, t } from "$lib/i18n/index.js";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { UiNode } from "$lib/agent/ui-catalog.js";
	import { uiNodeToSvelte } from "$lib/agent/ui-to-svelte.js";
	import UiRenderer from "./ui-renderer.svelte";

	let {
		root,
		title,
	}: {
		root: UiNode;
		title?: string;
	} = $props();

	let mode = $state<"preview" | "code">("preview");
	let viewport = $state<"desktop" | "mobile">("desktop");
	let copiedCode = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	const generated = $derived(uiNodeToSvelte(root));
	const zh = $derived(getLocale() === "zh");

	function copyCode() {
		navigator.clipboard
			.writeText(generated.code)
			.then(() => {
				copiedCode = true;
				clearTimeout(copyTimer);
				copyTimer = setTimeout(() => (copiedCode = false), 2000);
			})
			.catch(() => {});
	}

	onDestroy(() => clearTimeout(copyTimer));
</script>

<div class="w-full overflow-hidden rounded-lg border-[0.5px] border-border bg-background">
	<div
		class="flex flex-wrap items-center justify-between gap-2 border-b-[0.5px] border-border bg-muted/25 px-3 py-1.5"
	>
		<span class="min-w-0 truncate text-xs font-medium text-muted-foreground">
			{title || (zh ? "界面预览" : "Interface preview")}
		</span>

		<div class="flex shrink-0 flex-wrap items-center gap-1.5">
			{#if mode === "preview"}
				<div
					role="group"
					aria-label={zh ? "预览宽度" : "Preview width"}
					class="flex items-center rounded-md border-[0.5px] border-border bg-background p-0.5"
				>
					<Button
						size="xs"
						shape="square"
						variant={viewport === "desktop" ? "secondary" : "ghost"}
						aria-label={zh ? "桌面宽度" : "Desktop width"}
						aria-pressed={viewport === "desktop"}
						onclick={() => (viewport = "desktop")}
					>
						<MonitorIcon />
						<span class="hidden sm:inline">{t("docs.desktop")}</span>
					</Button>
					<Button
						size="xs"
						shape="square"
						variant={viewport === "mobile" ? "secondary" : "ghost"}
						aria-label={zh ? "窄屏宽度（390px）" : "Narrow width (390px)"}
						aria-pressed={viewport === "mobile"}
						onclick={() => (viewport = "mobile")}
					>
						<SmartphoneIcon />
						<span>390px</span>
					</Button>
				</div>
			{/if}

			<div
				role="group"
				aria-label={zh ? "查看模式" : "View mode"}
				class="flex items-center rounded-md border-[0.5px] border-border bg-background p-0.5"
			>
				<Button
					size="xs"
					shape="square"
					variant={mode === "preview" ? "secondary" : "ghost"}
					aria-pressed={mode === "preview"}
					onclick={() => (mode = "preview")}
				>
					<EyeIcon />
					{t("docs.preview")}
				</Button>
				<Button
					size="xs"
					shape="square"
					variant={mode === "code" ? "secondary" : "ghost"}
					aria-pressed={mode === "code"}
					onclick={() => (mode = "code")}
				>
					<CodeIcon />
					{t("docs.code")}
				</Button>
			</div>

			<Button
				size="xs"
				variant="outline"
				onclick={copyCode}
				aria-label={copiedCode ? (zh ? "已复制 Svelte 代码" : "Svelte code copied") : (zh ? "复制 Svelte 代码" : "Copy Svelte code")}
			>
				{#if copiedCode}
					<CheckIcon />
					{t("docs.copied")}
				{:else}
					<CopyIcon />
					{t("docs.copyCode")}
				{/if}
			</Button>
		</div>
	</div>

	{#if mode === "preview"}
		{#if viewport === "mobile"}
			<div class="flex justify-center bg-muted/20 p-4">
				<div
					data-preview-viewport="mobile"
					class="w-full max-w-sm overflow-x-auto rounded-lg border-[0.5px] border-border bg-background p-4"
				>
					<UiRenderer {root} />
				</div>
			</div>
		{:else}
			<div data-preview-viewport="desktop" class="p-4">
				<UiRenderer {root} />
			</div>
		{/if}
	{:else}
		<div class="flex flex-col gap-3 p-3">
			{#if generated.installCommand}
				<CodeBlock.Root size="sm">
					<CodeBlock.Header>
						<CodeBlock.Title>{zh ? "安装所需组件" : "Install required components"}</CodeBlock.Title>
						<CodeBlock.Actions>
							<CodeBlock.CopyButton
								value={generated.installCommand}
								copyLabel={zh ? "复制安装命令" : "Copy install command"}
								copiedLabel={zh ? "已复制安装命令" : "Install command copied"}
							/>
						</CodeBlock.Actions>
					</CodeBlock.Header>
					<CodeBlock.Content code={generated.installCommand} />
				</CodeBlock.Root>
			{/if}

			<CodeBlock.Root size="sm">
				<CodeBlock.Header>
					<CodeBlock.Title>{zh ? "Svelte 5 源码" : "Svelte 5 source"}</CodeBlock.Title>
					<CodeBlock.Actions>
						<CodeBlock.CopyButton
							value={generated.code}
							copyLabel={zh ? "复制源码" : "Copy source code"}
							copiedLabel={zh ? "已复制源码" : "Source code copied"}
						/>
					</CodeBlock.Actions>
				</CodeBlock.Header>
				<CodeBlock.Content code={generated.code} lineNumbers class="max-h-96" />
			</CodeBlock.Root>
		</div>
	{/if}
</div>
