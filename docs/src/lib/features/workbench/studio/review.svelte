<script lang="ts">
	import { dev } from "$app/environment";
	import Copy from "@lucide/svelte/icons/copy";
	import Download from "@lucide/svelte/icons/download";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import { draftKey, flashKey, downloadPreset } from "./storage.js";
	import {
		difference,
		fields,
		themeCss,
		makePreset,
		type Base,
		type ThemeSession,
	} from "./theme.js";
	import { wb, workbenchChinese } from "../copy.js";
	import { TOKEN_OVERRIDE_PATH } from "../token-overrides.js";

	let {
		base,
		session,
		open = $bindable(false),
	}: { base: Base; session: ThemeSession; open: boolean } = $props();
	const target = "docs/" + TOKEN_OVERRIDE_PATH;
	const zh = $derived(workbenchChinese());
	const edits = $derived(
		fields.filter((f) => session.values[f.key] !== session.spec.baseline[f.key])
	);
	let writing = $state(false);
	let error = $state("");
	let copied = $state(false);
	$effect(() => {
		if (!open) {
			error = "";
			copied = false;
		}
	});
	async function copy() {
		try {
			await navigator.clipboard.writeText(themeCss(base, session.values));
			copied = true;
			error = "";
		} catch {
			error = wb(
				"浏览器未允许复制，请导出草稿。",
				"Clipboard unavailable. Export the draft instead."
			);
		}
	}
	async function write() {
		if (!dev || !edits.length || writing) return;
		writing = true;
		error = "";
		try {
			const response = await fetch("/__valar/token-overrides", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					base,
					override: difference(base, session.values),
					expected: difference(base, session.spec.baseline),
				}),
			});
			const body = await response.json();
			if (!response.ok || body.file !== target)
				throw new Error(body.error ?? "HTTP " + response.status);
			try {
				sessionStorage.removeItem(draftKey(base));
				sessionStorage.setItem(flashKey, base);
			} catch {
				/* Disk is the authority after a successful rebuild. */
			}
			location.reload();
		} catch (reason) {
			writing = false;
			error =
				wb("未能确认写回，草稿已保留。", "Write not confirmed. Your draft was preserved. ") +
				(reason instanceof Error ? reason.message : "");
		}
	}
</script>

<Dialog.Root
	{open}
	onOpenChange={(next) => {
		if (!writing) open = next;
	}}
>
	<Dialog.Content
		closeLabel={wb("关闭", "Close")}
		showCloseButton={!writing}
		class="flex max-h-[90dvh] flex-col gap-3 overflow-hidden! p-4 sm:max-w-[620px] sm:gap-4 sm:p-6"
	>
		<Dialog.Header>
			<Dialog.Title>{wb("审查更改", "Review changes")} · {edits.length}</Dialog.Title>
			<Dialog.Description>
				{wb("基础主题", "Base")} <strong class="capitalize">{base}</strong>
				{dev
					? wb(" · 只写入此主题，不提交 Git。", " · Only this base will be updated. No Git commit.")
					: wb(" · 生产预览仅支持导出。", " · Preview builds support export only.")}
			</Dialog.Description>
			<code class="text-xs break-all text-muted-foreground">{target}</code>
		</Dialog.Header>
		<ScrollArea
			type="hover"
			appearance="settings"
			overscroll="contain"
			class="flex min-h-0 flex-col overflow-hidden border-y [&>[data-slot=scroll-area-viewport]]:h-auto [&>[data-slot=scroll-area-viewport]]:min-h-0"
			viewportLabel={wb("更改清单", "Changes")}
		>
			<div class="divide-y">
				{#each edits as field (field.key)}
					<div class="grid min-w-0 gap-2 py-3 pr-2">
						<div class="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px]">
							<span class="text-muted-foreground"
								>{field.mode === "light"
									? wb("浅色", "Light")
									: field.mode === "dark"
										? wb("深色", "Dark")
										: wb("共享", "Shared")}</span
							>
							<strong class="font-medium">{field.title[zh ? 0 : 1]}</strong>
							<code class="text-xs text-muted-foreground">--{field.token}</code>
						</div>
						{#each [session.spec.baseline[field.key]!, session.values[field.key]!] as value, i (i)}
							<div class="flex min-w-0 items-center gap-2 text-xs" class:text-muted-foreground={!i}>
								<span class="min-w-9 shrink-0"
									>{i ? wb("草稿", "Draft") : wb("库内", "Library")}</span
								>
								{#if field.kind === "color"}<span
										class="size-4 shrink-0 rounded border"
										style:background-color={value}
									></span>{/if}
								<code class="min-w-0 break-all">{value}</code>
							</div>
						{/each}
					</div>
				{:else}
					<p class="py-8 text-center text-sm text-muted-foreground">
						{wb("草稿与库内版本一致。", "Draft matches the library.")}
					</p>
				{/each}
			</div>
		</ScrollArea>
		{#if error}<p class="text-sm break-words text-destructive" role="alert">{error}</p>{/if}
		<div class="flex flex-wrap items-center justify-end gap-2">
			<Button variant="ghost" size="sm" onclick={copy} disabled={writing}
				><Copy />{copied ? wb("已复制", "Copied") : wb("复制 CSS", "Copy CSS")}</Button
			>
			<Button
				variant="outline"
				size="sm"
				disabled={writing}
				onclick={() => downloadPreset(makePreset("draft", base, session.values))}
				><Download />{wb("导出 JSON", "Export JSON")}</Button
			>
			{#if dev}
				<Button size="sm" loading={writing} disabled={!edits.length} onclick={write}
					>{writing ? wb("写回中…", "Writing…") : wb("确认写回", "Confirm write")}</Button
				>
			{/if}
		</div>
	</Dialog.Content>
</Dialog.Root>
