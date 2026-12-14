<script lang="ts">
	import { Separator } from "@valar/svelte-ui/separator";
	import { Switch } from "@valar/svelte-ui/switch";
	import { tick } from "svelte";
	import { isComposing } from "../../../keyboard";
	import {
		type AIInputMenuKind,
		type MenuFocusEdge,
		focusInlineSubmenuEntry,
		focusMenuEntry,
		focusSubmenuTrigger,
		handleMenuKeyDown,
		handleTriggerKeyDown,
	} from "../../../groups/chat/ai-input-menu";
	import {
		type ChatAgentOption,
		type ChatMenuAction,
		type ChatPlusMenuItem,
		type ChatSettingGroup,
		getDefaultSettings,
		getSettingOption,
		isReducedMotion,
		normalizeEffort,
		watchReducedMotion,
	} from "../../../groups/chat/chat-data";

	interface Props {
		agents?: ChatAgentOption[];
		defaultAgent?: string;
		settingGroups?: ChatSettingGroup[];
		defaultSettings?: Record<string, string>;
		menuActions?: ChatMenuAction[];
		menuItems?: ChatPlusMenuItem[];
		placeholder?: string;
		showMessages?: boolean;
		onSend?: (message: string, meta: { agent: string; settings: Record<string, string> }) => void;
		onMicClick?: () => void;
		onPlusClick?: () => void;
		onMenuSelect?: (value: string) => void;
		onMenuToggle?: (value: string, checked: boolean) => void;
		onAgentChange?: (value: string) => void;
		onSettingsChange?: (settings: Record<string, string>) => void;
	}

	let {
		agents = [],
		defaultAgent,
		settingGroups = [],
		defaultSettings,
		menuActions = [],
		menuItems = [],
		placeholder = "Ask for follow-up changes",
		showMessages = true,
		onSend,
		onMicClick,
		onPlusClick,
		onMenuSelect,
		onMenuToggle,
		onAgentChange,
		onSettingsChange,
	}: Props = $props();

	function initToggles(items: ChatPlusMenuItem[]): Record<string, boolean> {
		const acc: Record<string, boolean> = {};
		for (const item of items) {
			if (item.type === "toggle") acc[item.value] = item.defaultChecked ?? false;
			for (const child of item.items ?? []) {
				if (child.type === "toggle") acc[child.value] = child.defaultChecked ?? false;
			}
		}
		return acc;
	}

	let value = $state("");
	let messages = $state<Array<{ id: number; text: string }>>([]);
	let waveRun = $state(0);
	let agentOverride = $state<string | undefined>(undefined);
	let settingsOverride = $state<Record<string, string> | undefined>(undefined);
	let toggleOverrides = $state<Record<string, boolean>>({});
	let openMenu = $state<"plus" | "agent" | "settings" | null>(null);
	let menuSide = $state<"top" | "bottom">("top");
	let plusSubmenu = $state<string | null>(null);
	let settingsSubmenu = $state<string | null>(null);
	let reduced = $state(isReducedMotion());

	const agent = $derived(agentOverride ?? defaultAgent ?? agents[0]?.value ?? "");
	const settings = $derived(settingsOverride ?? getDefaultSettings(settingGroups, defaultSettings));
	const toggles = $derived({ ...initToggles(menuItems), ...toggleOverrides });

	let rootEl: HTMLDivElement | undefined = $state();
	let textareaEl: HTMLTextAreaElement | undefined = $state();
	let messagesEl: HTMLDivElement | undefined = $state();
	let plusTriggerEl: HTMLButtonElement | undefined = $state();
	let agentTriggerEl: HTMLButtonElement | undefined = $state();
	let settingsTriggerEl: HTMLButtonElement | undefined = $state();
	let menuEl: HTMLDivElement | undefined = $state();
	let nextId = 0;
	let waveTimer: number | undefined;
	const menuPrefix = `vchat-ai-${Math.random().toString(36).slice(2, 7)}`;

	function toggleMenuItem(value: string, checked: boolean) {
		toggleOverrides = { ...toggleOverrides, [value]: checked };
		onMenuToggle?.(value, checked);
	}

	function getTrigger(kind: AIInputMenuKind | null): HTMLButtonElement | undefined {
		if (kind === "plus") return plusTriggerEl;
		if (kind === "agent") return agentTriggerEl;
		if (kind === "settings") return settingsTriggerEl;
		return undefined;
	}

	function closeAllMenus(restoreFocus = false) {
		const prev = openMenu;
		openMenu = null;
		plusSubmenu = null;
		settingsSubmenu = null;
		if (restoreFocus && prev) {
			tick().then(() => getTrigger(prev)?.focus());
		}
	}

	function openPlusSubmenu(key: string) {
		plusSubmenu = key;
		tick().then(() => focusMenuEntry(menuEl, "first"));
	}

	function closePlusSubmenu() {
		const prev = plusSubmenu;
		if (!prev) return false;
		plusSubmenu = null;
		tick().then(() => focusSubmenuTrigger(menuEl, prev));
		return true;
	}

	function closeSettingsSubmenu() {
		const prev = settingsSubmenu;
		if (!prev) return false;
		settingsSubmenu = null;
		tick().then(() => focusSubmenuTrigger(menuEl, prev));
		return true;
	}

	function handleEscape() {
		if (openMenu === "plus" && plusSubmenu) {
			closePlusSubmenu();
			return;
		}
		if (openMenu === "settings" && settingsSubmenu) {
			closeSettingsSubmenu();
			return;
		}
		closeAllMenus(true);
	}

	function onMenuKeyDown(e: KeyboardEvent) {
		handleMenuKeyDown(e, menuEl, {
			onEscape: handleEscape,
			onTab: () => closeAllMenus(false),
			onOpenSubmenu: (key) => {
				if (openMenu === "plus") openPlusSubmenu(key);
				else if (openMenu === "settings") {
					settingsSubmenu = key;
					tick().then(() => focusInlineSubmenuEntry(menuEl));
				}
			},
			onCloseSubmenu: () => {
				if (openMenu === "plus") return closePlusSubmenu();
				if (openMenu === "settings") return closeSettingsSubmenu();
				return false;
			},
		});
	}

	$effect(() => watchReducedMotion((v) => (reduced = v)));

	$effect(() => {
		return () => {
			if (waveTimer !== undefined) window.clearTimeout(waveTimer);
		};
	});

	$effect(() => {
		if (!openMenu) return;
		const onPointerDown = (e: PointerEvent) => {
			if (rootEl?.contains(e.target as Node)) return;
			closeAllMenus(false);
		};
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key !== "Escape" || isComposing(e)) return;
			e.preventDefault();
			handleEscape();
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	});

	const hasValue = $derived(value.trim() !== "");
	const activePlusParent = $derived(plusSubmenu ? menuItems.find((i) => i.value === plusSubmenu) : undefined);
	const selectedAgent = $derived(agents.find((a) => a.value === agent) ?? agents[0]);
	const effortGroup = $derived(
		settingGroups.find((g) => g.id === "effort") ?? settingGroups.find((g) => g.display === "submenu"),
	);
	const effortLevel = $derived(normalizeEffort(effortGroup ? settings[effortGroup.id] : undefined));
	const effortBars = $derived(
		effortLevel === "low"
			? [3.25, 4.75, 0]
			: effortLevel === "high"
				? [4.5, 7.5, 10.5]
				: [4.5, 7.5, 0],
	);
	const barXs = [1.5, 5.75, 10];

	function syncHeight() {
		if (!textareaEl) return;
		textareaEl.style.height = "auto";
		textareaEl.style.height = `${Math.min(textareaEl.scrollHeight, 132)}px`;
	}

	function handleSend() {
		const trimmed = value.trim();
		if (!trimmed) return;
		nextId += 1;
		messages = [...messages, { id: nextId, text: trimmed }];
		onSend?.(trimmed, { agent, settings: { ...settings } });
		value = "";
		requestAnimationFrame(() => {
			if (textareaEl) textareaEl.style.height = "auto";
			messagesEl?.scrollTo({
				top: messagesEl.scrollHeight,
				behavior: reduced ? "auto" : "smooth",
			});
		});
		if (!reduced) {
			waveRun += 1;
			window.clearTimeout(waveTimer);
			waveTimer = window.setTimeout(() => (waveRun = 0), 900);
		}
	}

	function openPopover(which: AIInputMenuKind, el: HTMLElement, edge?: MenuFocusEdge) {
		const rect = el.getBoundingClientRect();
		menuSide = window.innerHeight - rect.bottom < 190 ? "top" : "bottom";
		plusSubmenu = null;
		settingsSubmenu = null;
		openMenu = which;
		const targetEdge = edge ?? (which === "agent" ? "checked" : "first");
		tick().then(() => focusMenuEntry(menuEl, targetEdge));
	}

	function togglePopover(which: AIInputMenuKind, el: HTMLElement) {
		if (openMenu === which) {
			closeAllMenus(false);
			return;
		}
		openPopover(which, el);
	}

	function updateSetting(groupId: string, val: string) {
		const next = { ...settings, [groupId]: val };
		settingsOverride = next;
		onSettingsChange?.(next);
		closeAllMenus(true);
	}
</script>

{#snippet menuIcon(kind?: ChatPlusMenuItem["icon"] | ChatMenuAction["icon"])}
	{#if kind === "paperclip"}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
		</svg>
	{:else if kind === "image"}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<rect width="18" height="18" x="3" y="3" rx="2" />
			<circle cx="9" cy="9" r="2" />
			<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
		</svg>
	{:else if kind === "globe"}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<circle cx="12" cy="12" r="10" />
			<path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
		</svg>
	{:else if kind === "code"}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<polyline points="16 18 22 12 16 6" />
			<polyline points="8 6 2 12 8 18" />
		</svg>
	{:else if kind === "sliders"}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<line x1="4" x2="20" y1="7" y2="7" />
			<line x1="4" x2="20" y1="17" y2="17" />
			<circle cx="9" cy="7" r="2" />
			<circle cx="15" cy="17" r="2" />
		</svg>
	{:else if kind}
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" />
		</svg>
	{/if}
{/snippet}

{#snippet plusRow(item: ChatPlusMenuItem, inSub: boolean)}
	{#if item.type === "separator"}
		<Separator decorative class="vchat-ai-divider" />
	{:else if item.type === "toggle"}
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
		<div
			class="vchat-ai-menuitem-row"
			onclick={(e) => {
				if ((e.target as HTMLElement | null)?.closest('[role="switch"]')) return;
				toggleMenuItem(item.value, !(toggles[item.value] ?? false));
			}}
		>
			<span class="vchat-ai-menuitem-left">
				{@render menuIcon(item.icon)}
				<span>{item.label}</span>
			</span>
			<Switch
				size="sm"
				aria-label={item.label}
				checked={toggles[item.value] ?? false}
				onCheckedChange={(checked) => toggleMenuItem(item.value, checked)}
			/>
		</div>
	{:else if !inSub && item.items?.length}
		<button
			type="button"
			class="vchat-ai-menuitem"
			data-submenu-trigger={item.value}
			aria-haspopup="menu"
			onclick={() => openPlusSubmenu(item.value)}
		>
			<span class="vchat-ai-menuitem-left">
				{@render menuIcon(item.icon)}
				<span>{item.label}</span>
			</span>
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
				<path d="m9 18 6-6-6-6" />
			</svg>
		</button>
	{:else}
		<button
			type="button"
			role="menuitem"
			class="vchat-ai-menuitem"
			onclick={() => {
				onMenuSelect?.(item.value);
				closeAllMenus(true);
			}}
		>
			<span class="vchat-ai-menuitem-left">
				{@render menuIcon(item.icon)}
				<span>{item.label}</span>
			</span>
			{#if item.shortcut}<span class="vchat-muted">{item.shortcut}</span>{/if}
		</button>
	{/if}
{/snippet}

<div class="vchat-ai" bind:this={rootEl}>
	{#if showMessages && messages.length > 0}
		<div class="vchat-ai-messages" role="log" aria-live="polite" bind:this={messagesEl}>
			{#each messages as m (m.id)}
				<div class="vchat-ai-msg">{m.text}</div>
			{/each}
		</div>
	{/if}

	<div class="vchat-ai-box">
		{#if waveRun > 0}
			{#key waveRun}
				<div class="vchat-ai-wave" aria-hidden="true">
					<div class="vchat-ai-wave-band"></div>
				</div>
			{/key}
		{/if}

		<textarea
			bind:this={textareaEl}
			rows="1"
			aria-label="Message"
			class="vchat-ai-textarea"
			{placeholder}
			bind:value
			oninput={syncHeight}
			onkeydown={(e) => {
				if (isComposing(e)) return;
				if (e.key === "Enter" && !e.shiftKey) {
					e.preventDefault();
					handleSend();
				}
			}}
		></textarea>

		<div class="vchat-ai-bar">
			{#if menuItems.length > 0}
				<div class="vchat-ai-anchor">
					<button
						bind:this={plusTriggerEl}
						type="button"
						class="vchat-ai-iconbtn"
						aria-label="More options"
						aria-haspopup="menu"
						aria-expanded={openMenu === "plus"}
						aria-controls={openMenu === "plus" ? `${menuPrefix}-plus` : undefined}
						onclick={(e) => togglePopover("plus", e.currentTarget)}
						onkeydown={(e) =>
							handleTriggerKeyDown(e, openMenu === "plus", (edge) => openPopover("plus", e.currentTarget, edge))
						}
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
							<path d="M5 12h14M12 5v14" />
						</svg>
					</button>
					{#if openMenu === "plus"}
						<div
							id={`${menuPrefix}-plus`}
							bind:this={menuEl}
							class="vchat-ai-popover"
							data-side={menuSide}
							data-align="start"
							role="menu"
							aria-label="More options"
							tabindex="-1"
							onkeydown={onMenuKeyDown}
						>
							{#if activePlusParent}
								<button type="button" class="vchat-ai-menuitem" onclick={() => closePlusSubmenu()}>
									<span class="vchat-ai-menuitem-left">
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
											<path d="m15 18-6-6 6-6" />
										</svg>
										<span>{activePlusParent.label}</span>
									</span>
								</button>
								<Separator decorative class="vchat-ai-divider" />
								{#each activePlusParent.items ?? [] as item (item.value)}
									{@render plusRow(item, true)}
								{/each}
							{:else}
								{#each menuItems as item (item.value)}
									{@render plusRow(item, false)}
								{/each}
							{/if}
						</div>
					{/if}
				</div>
			{:else}
				<button type="button" class="vchat-ai-iconbtn" aria-label="Add attachment" onclick={onPlusClick}>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
						<path d="M5 12h14M12 5v14" />
					</svg>
				</button>
			{/if}

			{#if agents.length > 0}
				<div class="vchat-ai-anchor">
					<button
						bind:this={agentTriggerEl}
						type="button"
						class="vchat-ai-chip"
						aria-label="Select agent"
						aria-haspopup="menu"
						aria-expanded={openMenu === "agent"}
						aria-controls={openMenu === "agent" ? `${menuPrefix}-agent` : undefined}
						onclick={(e) => togglePopover("agent", e.currentTarget)}
						onkeydown={(e) =>
							handleTriggerKeyDown(e, openMenu === "agent", (edge) => openPopover("agent", e.currentTarget, edge))
						}
					>
						<span class="vchat-ai-chip-label">{selectedAgent?.label}</span>
						<svg class="vchat-ai-chev" data-open={openMenu === "agent"} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
							<path d="m6 9 6 6 6-6" />
						</svg>
					</button>
					{#if openMenu === "agent"}
						<div
							id={`${menuPrefix}-agent`}
							bind:this={menuEl}
							class="vchat-ai-popover"
							data-side={menuSide}
							data-align="start"
							role="menu"
							aria-label="Select agent"
							tabindex="-1"
							onkeydown={onMenuKeyDown}
						>
							{#each agents as opt (opt.value)}
								<button
									type="button"
									role="menuitemradio"
									aria-checked={opt.value === selectedAgent?.value}
									class="vchat-ai-menuitem"
									onclick={() => {
										agentOverride = opt.value;
										onAgentChange?.(opt.value);
										closeAllMenus(true);
									}}
								>
									<span>{opt.label}</span>
									{#if opt.value === selectedAgent?.value}
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
											<path d="M20 6 9 17l-5-5" />
										</svg>
									{/if}
								</button>
							{/each}
						</div>
					{/if}
				</div>
			{/if}

			<div class="vchat-ai-right">
				{#if settingGroups.length > 0 || menuActions.length > 0}
					<div class="vchat-ai-anchor">
						<button
							bind:this={settingsTriggerEl}
							type="button"
							class="vchat-ai-settings-btn"
							aria-label="Select settings"
							aria-haspopup="menu"
							aria-expanded={openMenu === "settings"}
							aria-controls={openMenu === "settings" ? `${menuPrefix}-settings` : undefined}
							onclick={(e) => togglePopover("settings", e.currentTarget)}
							onkeydown={(e) =>
								handleTriggerKeyDown(e, openMenu === "settings", (edge) => openPopover("settings", e.currentTarget, edge))
							}
						>
							<svg class="vchat-ai-effort" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								{#each effortBars as h, i (barXs[i])}
									<rect x={barXs[i]} y={12.5 - h} width="2.5" height={h} rx="1" fill="currentColor" opacity={h > 0 ? 1 : 0} />
								{/each}
							</svg>
							{#each settingGroups as g, idx (g.id)}
								<span class={idx === 0 ? "vchat-ai-settings-text" : "vchat-ai-settings-sub"}>
									{getSettingOption(g, settings[g.id] ?? "")?.label}
								</span>
							{/each}
							<svg class="vchat-ai-chev" data-open={openMenu === "settings"} width="10" height="10" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</button>
						{#if openMenu === "settings"}
							<div
								id={`${menuPrefix}-settings`}
								bind:this={menuEl}
								class="vchat-ai-popover"
								data-side={menuSide}
								data-align="end"
								role="menu"
								aria-label="Prompt settings"
								tabindex="-1"
								onkeydown={onMenuKeyDown}
							>
								{#each menuActions as act (act.id)}
									<button
										type="button"
										role="menuitem"
										class="vchat-ai-menuitem"
										onclick={() => {
											onMenuSelect?.(act.id);
											closeAllMenus(true);
										}}
									>
										<span class="vchat-ai-menuitem-left">
											{@render menuIcon(act.icon)}
											<span>{act.label}</span>
										</span>
									</button>
								{/each}
								{#if menuActions.length > 0 && settingGroups.length > 0}
									<Separator decorative class="vchat-ai-divider" />
								{/if}
								{#each settingGroups.filter((g) => g.display === "featured") as g (g.id)}
									{@const cur = getSettingOption(g, settings[g.id] ?? "")}
									{#if cur}
										<div class="vchat-ai-featured">
											<div>
												<p class="vchat-ai-featured-title">{cur.label}</p>
												{#if cur.description}<p class="vchat-ai-featured-desc">{cur.description}</p>{/if}
											</div>
											<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
												<path d="M20 6 9 17l-5-5" />
											</svg>
										</div>
									{/if}
								{/each}
								{#each settingGroups.filter((g) => g.display === "submenu") as g (g.id)}
									{@const isOpen = settingsSubmenu === g.id}
									<Separator decorative class="vchat-ai-divider" />
									<button
										type="button"
										class="vchat-ai-menuitem"
										data-submenu-trigger={g.id}
										aria-expanded={isOpen}
										onclick={() => (settingsSubmenu = isOpen ? null : g.id)}
									>
										<span>{g.label}</span>
										<span class="vchat-ai-menuitem-left">
											<span class="vchat-muted">{getSettingOption(g, settings[g.id] ?? "")?.label}</span>
											<svg class="vchat-ai-chev vchat-ai-chev-right" data-open={isOpen} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
												<path d="m9 18 6-6-6-6" />
											</svg>
										</span>
									</button>
									{#if isOpen}
										<div class="vchat-ai-inline-sub">
											{#each g.options as opt (opt.value)}
												<button
													type="button"
													role="menuitemradio"
													aria-checked={settings[g.id] === opt.value}
													class="vchat-ai-menuitem"
													onclick={() => updateSetting(g.id, opt.value)}
												>
													<span>{opt.label}</span>
													{#if settings[g.id] === opt.value}
														<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
															<path d="M20 6 9 17l-5-5" />
														</svg>
													{/if}
												</button>
											{/each}
										</div>
									{/if}
								{/each}
								{#each settingGroups.filter((g) => g.moreMenuLabel) as g (`${g.id}-more`)}
									{@const subKey = `${g.id}-more`}
									{@const isOpen = settingsSubmenu === subKey}
									<Separator decorative class="vchat-ai-divider" />
									<button
										type="button"
										class="vchat-ai-menuitem"
										data-submenu-trigger={subKey}
										aria-expanded={isOpen}
										onclick={() => (settingsSubmenu = isOpen ? null : subKey)}
									>
										<span>{g.moreMenuLabel}</span>
										<svg class="vchat-ai-chev vchat-ai-chev-right" data-open={isOpen} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
											<path d="m9 18 6-6-6-6" />
										</svg>
									</button>
									{#if isOpen}
										<div class="vchat-ai-inline-sub">
											{#each g.options as opt (opt.value)}
												<button
													type="button"
													role="menuitemradio"
													aria-checked={settings[g.id] === opt.value}
													class="vchat-ai-menuitem"
													onclick={() => updateSetting(g.id, opt.value)}
												>
													<span>{opt.label}</span>
													{#if settings[g.id] === opt.value}
														<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
															<path d="M20 6 9 17l-5-5" />
														</svg>
													{/if}
												</button>
											{/each}
										</div>
									{/if}
								{/each}
							</div>
						{/if}
					</div>
				{/if}

				<button type="button" class="vchat-ai-iconbtn vchat-ai-mic" aria-label="Use voice input" onclick={onMicClick}>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
						<path d="M19 10v2a7 7 0 0 1-14 0v-2" />
						<line x1="12" x2="12" y1="19" y2="22" />
					</svg>
				</button>

				<button
					type="button"
					class="vchat-ai-send"
					aria-label="Send message"
					disabled={!hasValue}
					onclick={handleSend}
				>
					<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m5 12 7-7 7 7" />
						<path d="M12 19V5" />
					</svg>
				</button>
			</div>
		</div>
	</div>
</div>
