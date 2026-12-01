<script lang="ts">
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import CornerDownLeftIcon from "@lucide/svelte/icons/corner-down-left";
	import SearchIcon from "@lucide/svelte/icons/search";
	import SquareDashedIcon from "@lucide/svelte/icons/square-dashed";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Kbd from "$lib/registry/ui/kbd/index.js";
	import type { ColorPalette } from "$lib/colors.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";
	import type { Locale } from "$lib/i18n/config.js";
	import { t } from "$lib/i18n/index.js";
	import { getMainNavItems, getSidebarNavItems, type NavItem } from "$lib/navigation.js";
	import { getCommand } from "$lib/package-manager.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { UserConfigContext, type PackageManager } from "$lib/user-config.svelte.js";
	import { cn } from "$lib/utils.js";
	import { loadContentIndex, searchContentIndex, type SearchResult } from "$lib/utils/search.js";
	import CommandMenuItem from "./command-menu-item.svelte";

	let {
		colors,
		blocks,
		closeMobileMenu,
	}: {
		colors: ColorPalette[];
		blocks?: { name: string; description: string; categories: string[] }[];
		closeMobileMenu?: () => void;
	} = $props();

	let open = $state(false);
	// The currently highlighted item's value (bound to the command). Everything the footer
	// shows is derived from it, which is far cheaper than observing every item for changes.
	let value = $state("");

	const userConfig = UserConfigContext.get();
	const clipboard = new UseClipboard();

	const locale = $derived((page.data.locale ?? "en") as Locale);
	const mainNavItems = $derived(getMainNavItems(locale));
	const sidebarNavItems = $derived(getSidebarNavItems(locale));

	const COMMAND_MENU_GROUP_ORDER = [
		"components",
		"ai-elements",
		"get-started",
		"changelog",
		"utilities",
		"installation",
		"dark-mode",
		"registry",
		"forms",
		"migration",
	] as const;

	const orderedSidebarGroups = $derived(
		COMMAND_MENU_GROUP_ORDER.map((key) => sidebarNavItems.find((group) => group.key === key))
			.filter((group): group is (typeof sidebarNavItems)[number] => group !== undefined)
			.map((group) => ({
				...group,
				items:
					group.items.length > 0
						? group.items
						: group.href
							? [{ title: group.title, href: group.href, items: [] }]
							: [],
			}))
	);

	type SelectedType = "color" | "page" | "component" | "block" | "search";

	function pageValue(groupTitle: string, title: string | undefined) {
		return title?.toString() ? `${groupTitle} ${title}` : "";
	}

	function addCommandPayload(pm: PackageManager, name: string) {
		const cmd = getCommand(pm, "execute", `@valar/svelte-cli add ${name}`);
		return `${cmd.command} ${cmd.args.join(" ")}`.trim();
	}

	// Maps each item's command value to what the footer should show when it is highlighted.
	const selections = $derived.by(() => {
		const pm = userConfig.current.packageManager;
		const map: Record<string, { type: SelectedType; payload: string }> = {};
		for (const item of mainNavItems) {
			map[pageValue(t("command.pages"), item.title)] = { type: "page", payload: "" };
		}
		for (const group of orderedSidebarGroups) {
			for (const item of group.items) {
				const isComponent = item.href?.includes("/components/") ?? false;
				map[pageValue(group.title, item.title)] = isComponent
					? { type: "component", payload: addCommandPayload(pm, item.href?.split("/").pop() ?? "") }
					: { type: "page", payload: "" };
			}
		}
		for (const block of blocks ?? []) {
			map[block.name] = { type: "block", payload: addCommandPayload(pm, block.name) };
		}
		for (const palette of colors) {
			for (const color of palette.colors) {
				map[color.class] = { type: "color", payload: color.class };
			}
		}
		for (const result of contentResults) {
			map[`Search ${result.href}`] = { type: "search", payload: "" };
		}
		return map;
	});

	const selected = $derived(selections[value]);
	const selectedType = $derived(selected?.type ?? null);
	const copyPayload = $derived(selected?.payload ?? "");
	// Only the small "Pages" group is rendered in the frame the dialog opens (like shadcn/ui);
	// the docs groups mount right after that frame paints so opening the menu is instant.
	let renderDelayedGroups = $state(false);
	// Bound to the input. Reset on open rather than close so the dialog never remounts items
	// it is about to tear down.
	let search = $state("");

	$effect(() => {
		if (!open) {
			renderDelayedGroups = false;
			return;
		}
		let timeout: ReturnType<typeof setTimeout> | undefined;
		const frame = requestAnimationFrame(() => {
			timeout = setTimeout(() => {
				renderDelayedGroups = true;
			});
		});
		return () => {
			cancelAnimationFrame(frame);
			clearTimeout(timeout);
		};
	});

	// Filtering is done here instead of by the command primitive so that only matching items
	// are ever mounted. The primitive would mount all ~340 items (250 of them colors) and
	// re-filter/re-sort every one of them on each keystroke, which is what made the menu lag.
	// Matching is the same plain substring check shadcn/ui uses.
	const normalizedSearch = $derived(search.trim().toLowerCase());
	const searching = $derived(Boolean(normalizedSearch));
	const labels = $derived(
		locale === "zh"
			? { component: "组件", example: "示例", section: "章节", page: "页面" }
			: { component: "Component", example: "Example", section: "Section", page: "Page" }
	);

	function exactComponent(item: { title: string; href?: string }) {
		if (!searching || !item.href?.includes("/components/")) return false;
		const slug = item.href.split("/").pop();
		return (
			item.title.toLowerCase() === normalizedSearch ||
			slug === normalizedSearch ||
			slug?.replaceAll("-", " ") === normalizedSearch
		);
	}

	function matches(haystack: string) {
		return normalizedSearch === "" || haystack.includes(normalizedSearch);
	}

	const pageResults = $derived(
		mainNavItems.filter((item) => matches(`${t("command.pages")} ${item.title} page`.toLowerCase()))
	);

	const groupResults = $derived.by(() => {
		const groups: { title: string; items: NavItem[] }[] = orderedSidebarGroups
			.map((group) => ({
				...group,
				items: group.items
					.filter((item) => {
						const isComponent = item.href?.includes("/components/") ?? false;
						return (
							exactComponent(item) ||
							matches(
								`${group.title} ${item.title}${isComponent ? " component" : ""}`.toLowerCase()
							)
						);
					})
					.sort((a, b) => Number(exactComponent(b)) - Number(exactComponent(a))),
			}))
			.filter((group) => group.items.length > 0);
		if (searching && pageResults.length) {
			const seen = new Set(groups.flatMap((group) => group.items.map((item) => item.href)));
			const pages = pageResults.filter((item) => !seen.has(item.href));
			if (pages.length) groups.push({ title: t("command.pages"), items: pages });
		}
		return groups;
	});

	const blockResults = $derived(
		(blocks ?? []).filter((block) =>
			matches(
				`${block.name} block ${block.description} ${block.categories.join(" ")}`.toLowerCase()
			)
		)
	);

	// Colors are only shown while searching, and only the ones whose class name matches, so a
	// query like "c" does not mount every color in the palette.
	const colorResults = $derived(
		normalizedSearch === ""
			? []
			: colors
					.map((palette) => ({
						...palette,
						colors: palette.colors.filter((color) => color.class.includes(normalizedSearch)),
					}))
					.filter((palette) => palette.colors.length > 0)
	);

	let searchData = $state.raw<SearchResult[]>();
	let searchFailed = $state(false);
	$effect(() => {
		searchData = undefined;
		if (!open || !searching) return;
		let active = true;
		searchFailed = false;
		void loadContentIndex(locale).then(
			(data) => {
				if (active) searchData = data;
			},
			() => {
				if (active) searchFailed = true;
			}
		);
		return () => {
			active = false;
		};
	});

	const contentResults = $derived.by(() => {
		if (!searchData || !normalizedSearch) return [];
		const pageHrefs = new Set(
			groupResults.flatMap((group) => group.items.map((item) => item.href ?? ""))
		);
		return searchContentIndex(searchData, search, pageHrefs);
	});

	const hasResults = $derived(
		contentResults.length > 0 ||
			pageResults.length > 0 ||
			groupResults.length > 0 ||
			blockResults.length > 0 ||
			colorResults.length > 0
	);

	function runCommand(command: () => unknown) {
		open = false;
		command();
	}

	function openCommandMenu() {
		search = "";
		// Close mobile menu first if callback is provided
		if (closeMobileMenu) {
			closeMobileMenu();
			// Wait for the mobile menu animation to start closing (100ms matches the transition duration)
			setTimeout(() => {
				open = true;
			}, 0);
		} else {
			open = true;
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
			if (
				(e.target instanceof HTMLElement && e.target.isContentEditable) ||
				e.target instanceof HTMLInputElement ||
				e.target instanceof HTMLTextAreaElement ||
				e.target instanceof HTMLSelectElement
			) {
				return;
			}

			e.preventDefault();
			if (open) {
				open = false;
			} else {
				openCommandMenu();
			}
		}

		if (open && e.key === "c" && (e.metaKey || e.ctrlKey)) {
			runCommand(() => {
				if (selectedType === "color") {
					clipboard.copy(copyPayload);
				}

				if (selectedType === "block") {
					clipboard.copy(copyPayload);
				}

				if (selectedType === "page" || selectedType === "component") {
					clipboard.copy(copyPayload);
				}
			});
		}
	}
</script>

{#snippet resultLabel(title: string, kind: SearchResult["kind"], href: string, parent?: string)}
	<span class="min-w-0 flex-1 text-start">
		<span class="block truncate">{title}</span>
		<span class="block truncate text-xs text-muted-foreground" title={href}
			>{parent ? `${parent} · ` : ""}{href}</span
		>
	</span>
	<span class="shrink-0 text-xs text-muted-foreground">{labels[kind]}</span>
{/snippet}

<svelte:document onkeydown={handleKeydown} />

<Dialog.Root
	bind:open
	onOpenChange={(next) => {
		if (next) {
			search = "";
			closeMobileMenu?.();
		}
	}}
>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="outline"
				aria-label={t("command.label")}
				class={cn(
					"relative size-7 justify-center rounded-[8px] border-[0.5px] border-border bg-card/90 text-[13px] text-muted-foreground shadow-none transition-colors hover:bg-accent/60 hover:text-foreground md:w-48 md:justify-start md:pl-2.5 lg:w-40 xl:w-56"
				)}
			>
				<SearchIcon class="size-3.5 md:mr-1.5" />
				<span class="hidden xl:inline-flex">{t("command.placeholder")}</span>
				<span class="hidden md:inline-flex xl:hidden">{t("header.search")}</span>
			</Button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content
		class="top-4 flex max-h-[calc(100dvh-2rem)] max-w-[calc(100%-2rem)] translate-y-0 flex-col overflow-hidden rounded-[12px] border-[0.5px] border-[color:lch(91.9%_0_282)] bg-[lch(100%_0_282)] bg-clip-padding p-2 pb-11 shadow-[0_9px_48px_lch(0%_0_0/.08),0_6px_24px_lch(0%_0_0/.1),0_1px_1px_lch(0%_0_0/.04)] sm:top-1/2 sm:max-w-lg sm:-translate-y-1/2 dark:border-[color:lch(25.68%_1.93_272)] dark:bg-[lch(12.72%_0.85_272)] dark:shadow-[0_4px_40px_rgb(0_0_0/.1),0_3px_20px_rgb(0_0_0/.125),0_1px_1px_rgb(0_0_0/.125)]"
	>
		<Dialog.Header class="sr-only">
			<Dialog.Title>{t("command.placeholder")}</Dialog.Title>
			<Dialog.Description>{t("command.searchDescription")}</Dialog.Description>
		</Dialog.Header>
		<Command.Root class="min-h-0 rounded-none bg-transparent" bind:value shouldFilter={false}>
			<Command.Input bind:value={search} placeholder={t("command.placeholder")} />
			<Command.List tabindex={-1} class="no-scrollbar min-h-0 scroll-pt-2 scroll-pb-1.5">
				{#if !hasResults}
					<div role="status" class="px-3 py-12 text-center text-sm text-muted-foreground">
						{searchFailed
							? t("command.failed")
							: !searchData
								? t("command.loading")
								: t("command.noResults")}
					</div>
				{/if}
				{#if pageResults.length && !searching}
					<Command.Group
						heading={t("command.pages")}
						class="!p-0 [&_[data-command-group-heading]]:scroll-mt-16 [&_[data-command-group-heading]]:!p-3 [&_[data-command-group-heading]]:!pb-1"
					>
						{#each pageResults as item (item.href)}
							<CommandMenuItem
								value={pageValue(t("command.pages"), item.title)}
								keywords={["page", item.title.toLowerCase()]}
								onSelect={() => {
									runCommand(() => {
										if (item.href) {
											goto(item.href);
										}
									});
								}}
							>
								<ArrowRightIcon />
								{item.title}
							</CommandMenuItem>
						{/each}
					</Command.Group>
				{/if}
				{#if renderDelayedGroups || searching}
					{#each groupResults as group (group.title)}
						<Command.Group
							heading={group.title}
							class="!p-0 [&_[data-command-group-heading]]:scroll-mt-16 [&_[data-command-group-heading]]:!p-3 [&_[data-command-group-heading]]:!pb-1"
						>
							{#each group.items as item (item.href ?? item.title)}
								{@const isComponent = item.href?.includes("/components/") ?? false}

								<CommandMenuItem
									class={searching ? "h-auto min-h-11" : undefined}
									value={pageValue(group.title, item.title)}
									keywords={isComponent ? ["component"] : undefined}
									onSelect={() => {
										runCommand(() => {
											if (item.href) {
												goto(item.href);
											}
										});
									}}
								>
									{#if isComponent}
										<div
											class="aspect-square size-4 rounded-full border border-dashed border-muted-foreground"
										></div>
									{:else}
										<ArrowRightIcon />
									{/if}
									{#if searching && item.href}
										{@render resultLabel(item.title, isComponent ? "component" : "page", item.href)}
									{:else}
										{item.title}
									{/if}
								</CommandMenuItem>
							{/each}
						</Command.Group>
					{/each}
					{#if blockResults.length}
						<Command.Group
							heading={t("nav.blocks")}
							class="!p-0 [&_[data-command-group-heading]]:!p-3"
						>
							{#each blockResults as block (block.name)}
								<CommandMenuItem
									value={block.name}
									keywords={["block", block.name, block.description, ...block.categories]}
									onSelect={() => {
										runCommand(() => {
											goto(
												`${locale === "zh" ? "/zh" : ""}/blocks/${block.categories[0]}#${block.name}`
											);
										});
									}}
								>
									<SquareDashedIcon />
									{block.description}
									<span
										class="ms-auto font-mono text-xs font-normal text-muted-foreground tabular-nums"
									>
										{block.name}
									</span>
								</CommandMenuItem>
							{/each}
						</Command.Group>
					{/if}
				{/if}
				{#if contentResults.length}
					<Command.Group
						heading={t("command.searchResults")}
						class="!p-0 [&_[data-command-group-heading]]:scroll-mt-16 [&_[data-command-group-heading]]:!p-3 [&_[data-command-group-heading]]:!pb-1"
					>
						{#each contentResults as result (result.href)}
							<CommandMenuItem
								class="h-auto min-h-11"
								value={`Search ${result.href}`}
								onSelect={() => runCommand(() => goto(result.href))}
							>
								{@render resultLabel(
									result.title,
									result.kind,
									result.href,
									result.href.includes("#") ? result.pageTitle : undefined
								)}
							</CommandMenuItem>
						{/each}
					</Command.Group>
				{/if}
				{#each colorResults as colorPalette (colorPalette.name)}
					<Command.Group
						heading={colorPalette.name.charAt(0).toUpperCase() + colorPalette.name.slice(1)}
						class="!p-0 [&_[data-command-group-heading]]:!p-3"
					>
						{#each colorPalette.colors as color (color.hex)}
							<CommandMenuItem
								value={color.class}
								keywords={["color", color.name, color.class]}
								onSelect={() => {
									runCommand(() => clipboard.copy(color.oklch));
								}}
							>
								<div
									class="border-ghost aspect-square size-4 rounded-sm bg-(--color) after:rounded-sm"
									style="--color: {color.oklch};"
								></div>
								{color.class}
								<span
									class="ms-auto font-mono text-xs font-normal text-muted-foreground tabular-nums"
								>
									{color.oklch}
								</span>
							</CommandMenuItem>
						{/each}
					</Command.Group>
				{/each}
			</Command.List>
		</Command.Root>
		<div
			class="absolute inset-x-0 bottom-0 z-20 flex h-10 items-center gap-2 rounded-b-xl border-t border-t-neutral-100 bg-neutral-50 px-4 text-xs font-medium text-muted-foreground dark:border-t-neutral-700 dark:bg-neutral-800"
		>
			<div class="flex items-center gap-2">
				<Kbd.Root class="border bg-background"><CornerDownLeftIcon /></Kbd.Root>
				{#if selectedType === "page" || selectedType === "component" || selectedType === "search"}
					{t("command.goToPage")}
				{/if}
				{#if selectedType === "color"}
					{t("command.copyOklch")}
				{/if}
			</div>
			{#if copyPayload}
				<Separator
					orientation="vertical"
					class="hidden !h-4 !self-center bg-neutral-200 sm:block dark:bg-neutral-700"
				/>
				<div class="hidden min-w-0 items-center gap-1 sm:flex">
					<Kbd.Group
						><Kbd.Root class="border bg-background">⌘</Kbd.Root>
						<Kbd.Root class="border bg-background">C</Kbd.Root>
					</Kbd.Group>
					<span class="truncate" title={copyPayload}>{copyPayload}</span>
				</div>
			{/if}
		</div>
	</Dialog.Content>
</Dialog.Root>
