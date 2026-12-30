<script lang="ts">
	import Book from "@lucide/svelte/icons/bookmark";
	import Download from "@lucide/svelte/icons/download";
	import Trash from "@lucide/svelte/icons/trash-2";
	import Upload from "@lucide/svelte/icons/upload";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import { readPresets, writePresets, downloadPreset } from "./storage.js";
	import {
		loadPreset,
		makePreset,
		presetSchema,
		readTheme,
		type Base,
		type ThemeSession,
		type Preset,
	} from "./theme.js";
	import { wb } from "../copy.js";
	import { editParameters } from "../parameter-engine.js";

	let {
		base,
		session,
		update,
		notify,
	}: {
		base: Base;
		session: ThemeSession;
		update: (s: ThemeSession) => void;
		notify: (text: string) => void;
	} = $props();
	let open = $state(false);
	let name = $state("");
	let error = $state("");
	let success = $state("");
	let pending = $state("");
	let presets = $state.raw<Preset[]>([]);
	let file = $state<HTMLInputElement | null>(null);
	const list = $derived(presets.filter((p) => p.base === base));
	const failure = () =>
		wb(
			"无法访问浏览器预设。可导出 JSON 备份。",
			"Browser storage is unavailable. Export JSON for a backup."
		);
	function toggle(next: boolean) {
		open = next;
		if (!next) return;
		name = "";
		error = "";
		success = "";
		pending = "";
		try {
			presets = readPresets(localStorage);
		} catch {
			error = failure();
		}
	}
	function save() {
		error = "";
		success = "";
		if (!name.trim()) return;
		try {
			const current = readPresets(localStorage);
			const preset = makePreset(name, base, session.values);
			if (current.some((p) => p.base === base && p.name === preset.name)) {
				error = wb("同一基础主题下已存在这个名称。", "This name is already used for this base.");
				return;
			}
			if (current.length >= 50) {
				error = wb(
					"最多 50 个预设，请先删除一个。",
					"Preset limit reached (50). Delete one first."
				);
				return;
			}
			presets = writePresets(localStorage, [preset, ...current]);
			name = "";
			success = wb("已保存到本机浏览器。", "Saved in this browser.");
		} catch {
			error = failure();
		}
	}
	function remove(item: Preset) {
		success = "";
		error = "";
		if (pending !== item.name) {
			pending = item.name;
			return;
		}
		try {
			presets = writePresets(
				localStorage,
				readPresets(localStorage).filter((p) => p.base !== item.base || p.name !== item.name)
			);
			pending = "";
		} catch {
			error = failure();
		}
	}
	function apply(preset?: Preset) {
		const values = preset ? loadPreset(preset, base) : readTheme(base, true);
		update(editParameters(session, values));
		open = false;
		notify(
			preset
				? wb("已载入预设 · ", "Applied · ") + preset.name
				: wb("已恢复主题初始值", "Restored base defaults")
		);
	}
	async function importFile(input: HTMLInputElement) {
		const selected = input.files?.[0];
		input.value = "";
		const start = base;
		if (!selected) return;
		success = "";
		error = "";
		try {
			if (selected.size > 50000) throw new Error("File too large");
			const preset = presetSchema.parse(JSON.parse(await selected.text()));
			if (!open || start !== base) return;
			if (preset.base !== base) {
				error = wb("请先切换基础主题再导入 · ", "Switch base before importing · ") + preset.base;
				return;
			}
			apply(preset);
		} catch {
			error = wb(
				"预设格式、版本或参数不受支持。当前草稿已保留。",
				"Invalid preset, version or tokens. Your draft is unchanged."
			);
		}
	}
</script>

<Dialog.Root {open} onOpenChange={toggle}>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="ghost"
				size="sm"
				class="px-2"
				title={wb("预设", "Presets")}
				aria-label={wb("预设", "Presets")}
			>
				<Book /><span class="hidden sm:inline">{wb("预设", "Presets")}</span>
			</Button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content
		closeLabel={wb("关闭", "Close")}
		class="flex max-h-[92dvh] flex-col gap-3 overflow-hidden! p-4 sm:max-w-[480px] sm:gap-4 sm:p-6"
	>
		<Dialog.Header>
			<Dialog.Title
				>{wb("主题预设", "Theme presets")} · <span class="capitalize">{base}</span></Dialog.Title
			>
			<Dialog.Description
				>{wb(
					"保存到本机浏览器。应用和导入仅更新草稿，保留锁定值。",
					"Saved in this browser. Applying or importing changes the draft and keeps locked values."
				)}</Dialog.Description
			>
		</Dialog.Header>
		<ScrollArea
			type="hover"
			appearance="settings"
			overscroll="contain"
			class="flex min-h-0 flex-col overflow-hidden [&>[data-slot=scroll-area-viewport]]:h-auto [&>[data-slot=scroll-area-viewport]]:min-h-0"
			viewportLabel={wb("预设列表", "Saved presets")}
		>
			<div class="grid gap-3 px-0.5">
				<form
					class="grid gap-2"
					onsubmit={(event) => {
						event.preventDefault();
						save();
					}}
				>
					<Label for="preset-title">{wb("预设名称", "Preset name")}</Label>
					<div class="flex items-center gap-2">
						<Input
							id="preset-title"
							placeholder={wb("例如，工作台浅色", "e.g. Daylight")}
							maxlength={60}
							bind:value={name}
						/>
						<Button type="submit" disabled={!name.trim()}>{wb("保存预设", "Save preset")}</Button>
					</div>
				</form>
				{#if error}<p class="text-sm text-destructive" role="alert">{error}</p>{/if}
				{#if success}<p class="text-sm text-muted-foreground" role="status">{success}</p>{/if}
				<div class="divide-y border-y">
					{#each list as p (p)}
						<div class="flex items-center gap-2 py-2.5">
							<span
								class="size-4 shrink-0 rounded-full border"
								style:background-color={p.override.light?.primary ??
									readTheme(base, true)["light.primary"]}
							></span>
							<span class="min-w-0 flex-1 truncate text-sm" title={p.name}>{p.name}</span>
							{#if pending === p.name}
								<Button variant="ghost" size="xs" onclick={() => (pending = "")}
									>{wb("取消", "Cancel")}</Button
								>
								<Button variant="destructive" size="xs" onclick={() => remove(p)}
									>{wb("确认删除", "Delete")}</Button
								>
							{:else}
								<Button variant="outline" size="xs" onclick={() => apply(p)}
									>{wb("应用", "Apply")}</Button
								>
								<Button
									variant="ghost"
									size="icon-xs"
									aria-label={wb("导出 ", "Export ") + p.name}
									onclick={() => downloadPreset(p)}><Download /></Button
								>
								<Button
									variant="ghost"
									size="icon-xs"
									aria-label={wb("删除 ", "Delete ") + p.name}
									onclick={() => remove(p)}><Trash /></Button
								>
							{/if}
						</div>
					{:else}
						<p class="py-5 text-center text-sm text-muted-foreground">
							{wb("当前基础主题还没有预设。", "No saved presets for this base.")}
						</p>
					{/each}
				</div>
				<div class="flex flex-wrap items-center gap-2">
					<Button variant="outline" size="sm" onclick={() => file?.click()}
						><Upload />{wb("导入 JSON", "Import JSON")}</Button
					>
					<input
						hidden
						type="file"
						accept=".json,application/json"
						bind:this={file}
						onchange={(event) => importFile(event.currentTarget)}
					/>
					<Button
						variant="outline"
						size="sm"
						onclick={() => downloadPreset(makePreset(name.trim() || "draft", base, session.values))}
						><Download />{wb("导出草稿", "Export draft")}</Button
					>
					<Button variant="ghost" size="sm" onclick={() => apply()}
						>{wb("恢复初始值", "Base defaults")}</Button
					>
				</div>
			</div>
		</ScrollArea>
	</Dialog.Content>
</Dialog.Root>
