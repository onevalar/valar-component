<script lang="ts">
	import Check from "@lucide/svelte/icons/check";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import ChevronLeft from "@lucide/svelte/icons/chevron-left";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import Link from "@lucide/svelte/icons/link-2";
	import Moon from "@lucide/svelte/icons/moon";
	import RotateCcw from "@lucide/svelte/icons/rotate-ccw";
	import Search from "@lucide/svelte/icons/search";
	import Sun from "@lucide/svelte/icons/sun";
	import Unlink from "@lucide/svelte/icons/unlink-2";
	import X from "@lucide/svelte/icons/x";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import TokenField from "./field.svelte";
	import {
		fields,
		groups,
		type Scheme,
		type ThemeSession,
		type Group,
		type Field,
	} from "./theme.js";
	import { wb, workbenchChinese } from "../copy.js";
	import { editParameters, resetParameters, toggleLock } from "../parameter-engine.js";
	import { hexToOklch, oklchToHex } from "../token-overrides.js";
	import type { Snippet } from "svelte";

	let {
		session,
		scheme,
		dual,
		onmode,
		update,
		children,
	}: {
		session: ThemeSession;
		scheme: Scheme;
		dual: boolean;
		onmode: (mode: Scheme) => void;
		update: (s: ThemeSession) => void;
		children: Snippet;
	} = $props();
	const zh = $derived(workbenchChinese());
	const modes = ["light", "dark"] as const;
	let full = $state(false);
	let query = $state("");
	const essentials = [
		"primary",
		"background",
		"card",
		"radius",
		"control-height",
		"spacing",
		"text-sm",
	];
	const quick = $derived(
		essentials.map((token) =>
			fields.find((f) => f.token === token && (!f.mode || f.mode === scheme))!
		)
	);
	function switchPanel() {
		full = !full;
		query = "";
		onlyChanges = false;
		if (viewport) viewport.scrollTop = 0;
	}
	let linked = $state(false);
	let onlyChanges = $state(false);
	let viewport = $state<HTMLElement | null>(null);
	let filteredOpen = $state<Partial<Record<Group, boolean>>>({});
	const filter = $derived(query.trim().replace(/^--/, "").toLowerCase());
	const filtering = $derived(Boolean(filter || onlyChanges));
	$effect(() => {
		if (query || onlyChanges || viewport) {
			filteredOpen = {};
			if (viewport) viewport.scrollTop = 0;
		}
	});
	let expanded = $state<Partial<Record<Group, boolean>>>({ colors: true, geometry: true });
	const modified = $derived(
		fields.filter((f) => session.values[f.key] !== session.spec.baseline[f.key])
	);
	const visible = $derived(
		fields.filter(
			(f) =>
				(!f.mode || f.mode === scheme) &&
				(!onlyChanges || modified.includes(f)) &&
				(!filter ||
					[f.token, ...f.title, ...groups[f.group as Group]]
						.join(" ")
						.toLowerCase()
						.includes(filter))
		)
	);
	const primaryKey = $derived(scheme + ".primary");
	const palettes = [
		["#2268dd", "蓝色", "Blue"],
		["#6855dd", "紫色", "Violet"],
		["#b94d85", "粉色", "Pink"],
		["#d14e3f", "珊瑚", "Coral"],
		["#b66312", "琥珀", "Amber"],
		["#068565", "翡翠", "Emerald"],
		["#087c97", "青色", "Cyan"],
		["#313136", "石墨", "Graphite"],
	];
	const groupKeys = Object.keys(groups) as Group[];
	function change(field: Field, value: string) {
		const patch: Record<string, string> = { [field.key]: value };
		if (field.mode && linked) for (const m of modes) patch[m + "." + field.token] = value;
		update(editParameters(session, patch));
	}
	function reset(field: Field) {
		const baseline = session.spec.baseline;
		const patch: Record<string, string> = { [field.key]: baseline[field.key]! };
		if (field.mode && linked)
			for (const m of modes) patch[m + "." + field.token] = baseline[m + "." + field.token]!;
		update(editParameters(session, patch));
	}
	function resetGroup(group: Group) {
		if (linked) update(resetParameters(session, group));
		else
			update(
				editParameters(
					session,
					Object.fromEntries(
						fields
							.filter((f) => f.group === group && (!f.mode || f.mode === scheme))
							.map((f) => [f.key, session.spec.baseline[f.key]!])
					)
				)
			);
	}
</script>

{#snippet colors()}
	<div
		class="flex flex-wrap justify-between gap-1"
		role="group"
		aria-label={wb("快速主色", "Accent palette")}
	>
		{#each palettes as [color, cn, en] (color)}
			{@const active = oklchToHex(session.values[primaryKey]!) === color}
			<Button
				size="icon-sm"
				variant="ghost"
				class="rounded-full p-0"
				disabled={session.locked.includes(primaryKey)}
				title={zh ? cn : en}
				aria-label={zh ? "主色 · " + cn : "Accent · " + en}
				aria-pressed={active}
				onclick={() =>
					change(
						fields.find((f) => f.key === primaryKey)!,
						hexToOklch(color!)
					)}
			>
				<span
					class="grid size-[22px] place-items-center rounded-full shadow-[inset_0_0_0_1px_#0001]"
					style:background-color={color}
				>
					{#if active}<Check class="size-3 text-white" strokeWidth={3} />{/if}
				</span>
			</Button>
		{/each}
	</div>
{/snippet}
{#snippet control(field: Field)}
	<TokenField
		{field}
		simple={!full}
		value={session.values[field.key]!}
		baseline={session.spec.baseline[field.key]!}
		locked={session.locked.includes(field.key)}
		onlock={() => update(toggleLock(session, field.key))}
		onedit={(value) => change(field, value)}
		onreset={() => reset(field)}
	/>
{/snippet}

<aside
	class="flex min-h-0 min-w-0 flex-col bg-card text-card-foreground"
	aria-label={wb("全局 token", "Global tokens")}
>
	<div class="grid gap-3 border-b border-border px-4 py-3">
		<div class="flex items-center gap-2">
			<h2 class="mr-auto text-sm font-semibold">
				{full ? wb("全部参数", "All tokens") : wb("全局主题", "Global theme")}
			</h2>
			{#if modified.length}
				<Button
					variant="ghost"
					size="icon-xs"
					title={wb("还原未锁定的修改", "Reset unlocked changes")}
					aria-label={wb("还原未锁定的修改", "Reset unlocked changes")}
					onclick={() => update(resetParameters(session))}><RotateCcw /></Button
				>
			{/if}
			<Button variant="ghost" size="xs" class="text-muted-foreground" onclick={switchPanel}>
				{#if full}<ChevronLeft />{wb("常用参数", "Essentials")}
				{:else}{wb("全部参数", "All tokens")}<ChevronRight />{/if}
			</Button>
		</div>
		{#if full}
			<div class="flex items-center gap-2">
				<div class="relative min-w-0 flex-1">
					<Search
						class="pointer-events-none absolute top-2 left-2.5 size-3.5 text-muted-foreground"
					/>
					<Input
						type="search"
						class="h-7.5 pr-2 pl-8 text-xs md:text-xs"
						bind:value={query}
						aria-label={wb("搜索参数", "Search tokens")}
						placeholder={wb("搜索名称或变量…", "Search tokens…")}
					/>
				</div>
				<Button
					variant="ghost"
					size="sm"
					aria-pressed={onlyChanges}
					class="px-2 text-xs"
					onclick={() => (onlyChanges = !onlyChanges)}>{wb("已修改", "Edited")}</Button
				>
			</div>
		{/if}
	</div>
	<ScrollArea
		bind:viewportRef={viewport}
		appearance="settings"
		type="hover"
		overscroll="contain"
		class="min-h-0 flex-1"
		viewportLabel={wb("参数面板", "Token controls")}
	>
		<div class="px-4 pt-4">{@render children()}</div>
		{#if full || dual || linked}
			<div class="flex items-center gap-1 px-4 pt-3 text-xs text-muted-foreground">
				{#if dual}
					<span class="mr-auto">{wb("编辑配色", "Edit colors")}</span>
					{#each modes as m (m)}
						<Button variant="ghost" size="xs" aria-pressed={scheme === m} onclick={() => onmode(m)}>
							{#if m === "light"}<Sun />{wb("浅色", "Light")}{:else}<Moon />{wb(
									"深色",
									"Dark"
								)}{/if}
						</Button>
					{/each}
				{:else}
					<span class="mr-auto inline-flex items-center gap-1.5">
						{#if scheme === "light"}<Sun class="size-3.5" />{wb(
								"浅色配色",
								"Light colors"
							)}{:else}<Moon class="size-3.5" />{wb("深色配色", "Dark colors")}{/if}
					</span>
				{/if}
				<Button
					variant="ghost"
					size="xs"
					aria-label={wb("同步修改浅深配色", "Edit both color schemes")}
					title={wb("同步修改浅深配色", "Edit both color schemes")}
					aria-pressed={linked}
					onclick={() => (linked = !linked)}
				>
					{#if linked}<Link />{wb("联动", "Linked")}{:else}<Unlink />{wb("独立", "Separate")}{/if}
				</Button>
			</div>
		{/if}
		{#if !full}
			<div class="grid gap-3 px-4 pt-5 pb-5">
				{@render control(quick[0]!)}
				{@render colors()}
				{#each quick.slice(1, 3) as field (field.key)}{@render control(field)}{/each}
				<div class="mt-2 grid gap-4 border-t pt-4">
					{#each quick.slice(3) as field (field.key)}{@render control(field)}{/each}
				</div>
			</div>
		{:else}
			{#each groupKeys as group (group)}
				{@const subset = visible.filter((f) => f.group === group)}
				{@const open = expanded[group] ?? false}
				{@const title = groups[group][zh ? 0 : 1]}
				{#if subset.length}
					<Collapsible.Root
						open={filtering ? filteredOpen[group] !== false : open}
						onOpenChange={(next) => {
							if (filtering) filteredOpen[group] = next;
							else expanded[group] = next;
						}}
						class="border-b border-border px-4"
					>
						<div class="flex items-center gap-1 py-2">
							<Collapsible.Trigger
								class="flex min-h-7 min-w-0 flex-1 items-center gap-1.5 rounded text-left text-[13px] font-semibold outline-none focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring [&[aria-expanded=false]>svg]:-rotate-90"
							>
								<ChevronDown class="size-3.5 text-muted-foreground" />{title}
							</Collapsible.Trigger>
							{#if subset.some((f) => modified.includes(f))}
								<Button
									variant="ghost"
									size="xs"
									class="text-xs text-muted-foreground"
									aria-label={wb("重置", "Reset ") + title}
									onclick={() => resetGroup(group)}>{wb("重置", "Reset")}</Button
								>
							{/if}
						</div>
						<Collapsible.Content>
							<div class="grid gap-2.5 pb-4">
								{#if group === "colors" && !filter && !onlyChanges}
									{@render colors()}
								{/if}
								{#each subset as field (field.key)}
									{@render control(field)}
								{/each}
							</div>
						</Collapsible.Content>
					</Collapsible.Root>
				{/if}
			{/each}
			{#if !visible.length}
				<div class="grid justify-items-center gap-2 p-5 text-center text-sm text-muted-foreground">
					{wb("当前模式没有匹配项", "No matching tokens in this mode")}
					<Button
						size="sm"
						variant="outline"
						onclick={() => {
							onlyChanges = false;
							query = "";
						}}><X />{wb("清除筛选", "Clear filters")}</Button
					>
				</div>
			{/if}
		{/if}
	</ScrollArea>
</aside>
