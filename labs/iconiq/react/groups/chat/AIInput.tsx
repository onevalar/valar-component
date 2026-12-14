import { Separator } from "@valar/react-ui/separator";
import { Switch } from "@valar/react-ui/switch";
import { isComposing } from "../../../keyboard";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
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
	type EffortLevel,
	getDefaultSettings,
	getSettingOption,
	normalizeEffort,
	watchReducedMotion,
} from "../../../groups/chat/chat-data";

export interface AIInputMessage {
	id: number;
	text: string;
}

export interface AIInputProps {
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

const MAX_TEXTAREA_HEIGHT = 132;
const WAVE_DURATION_MS = 900;

function collectToggles(items: ChatPlusMenuItem[]): Record<string, boolean> {
	const acc: Record<string, boolean> = {};
	for (const item of items) {
		if (item.type === "toggle") acc[item.value] = item.defaultChecked ?? false;
		for (const child of item.items ?? []) {
			if (child.type === "toggle") acc[child.value] = child.defaultChecked ?? false;
		}
	}
	return acc;
}

function EffortBars({ level }: { level: EffortLevel }) {
	const bars =
		level === "low"
			? [3.25, 4.75, 0]
			: level === "high"
				? [4.5, 7.5, 10.5]
				: [4.5, 7.5, 0];
	const xs = [1.5, 5.75, 10];
	return (
		<svg className="vchat-ai-effort" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
			{bars.map((h, i) => (
				<rect
					key={xs[i]}
					x={xs[i]}
					y={12.5 - h}
					width="2.5"
					height={h}
					rx="1"
					fill="currentColor"
					opacity={h > 0 ? 1 : 0}
				/>
			))}
		</svg>
	);
}

function MenuGlyph({ kind }: { kind?: ChatPlusMenuItem["icon"] | ChatMenuAction["icon"] }) {
	if (!kind) return null;
	if (kind === "paperclip")
		return (
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
			</svg>
		);
	if (kind === "image")
		return (
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<rect width="18" height="18" x="3" y="3" rx="2" />
				<circle cx="9" cy="9" r="2" />
				<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
			</svg>
		);
	if (kind === "globe")
		return (
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<circle cx="12" cy="12" r="10" />
				<path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
			</svg>
		);
	if (kind === "code")
		return (
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<polyline points="16 18 22 12 16 6" />
				<polyline points="8 6 2 12 8 18" />
			</svg>
		);
	if (kind === "sliders")
		return (
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<line x1="4" x2="20" y1="7" y2="7" />
				<line x1="4" x2="20" y1="17" y2="17" />
				<circle cx="9" cy="7" r="2" />
				<circle cx="15" cy="17" r="2" />
			</svg>
		);
	return (
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
			<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" />
		</svg>
	);
}

export function AIInput({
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
}: AIInputProps) {
	const [value, setValue] = useState("");
	const [messages, setMessages] = useState<AIInputMessage[]>([]);
	const [waveRun, setWaveRun] = useState(0);
	const [agent, setAgent] = useState(() => defaultAgent ?? agents[0]?.value ?? "");
	const [settings, setSettings] = useState(() => getDefaultSettings(settingGroups, defaultSettings));
	const [toggles, setToggles] = useState(() => collectToggles(menuItems));
	const [openMenu, setOpenMenu] = useState<"plus" | "agent" | "settings" | null>(null);
	const [menuSide, setMenuSide] = useState<"top" | "bottom">("top");
	const [plusSubmenu, setPlusSubmenu] = useState<string | null>(null);
	const [settingsSubmenu, setSettingsSubmenu] = useState<string | null>(null);
	const [reduced, setReduced] = useState(false);

	const rootRef = useRef<HTMLDivElement>(null);
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const messagesRef = useRef<HTMLDivElement>(null);
	const plusTriggerRef = useRef<HTMLButtonElement>(null);
	const agentTriggerRef = useRef<HTMLButtonElement>(null);
	const settingsTriggerRef = useRef<HTMLButtonElement>(null);
	const menuRef = useRef<HTMLDivElement>(null);
	const pendingFocusRef = useRef<(() => void) | null>(null);
	const nextIdRef = useRef(0);
	const waveTimerRef = useRef<number | undefined>(undefined);

	const getTrigger = useCallback((kind: AIInputMenuKind | null): HTMLButtonElement | null => {
		if (kind === "plus") return plusTriggerRef.current;
		if (kind === "agent") return agentTriggerRef.current;
		if (kind === "settings") return settingsTriggerRef.current;
		return null;
	}, []);

	const closeAllMenus = useCallback(
		(restoreFocus = false) => {
			const prev = openMenu;
			if (restoreFocus && prev) {
				pendingFocusRef.current = () => getTrigger(prev)?.focus();
			}
			setOpenMenu(null);
			setPlusSubmenu(null);
			setSettingsSubmenu(null);
		},
		[getTrigger, openMenu],
	);

	const openPlusSubmenu = useCallback((key: string) => {
		pendingFocusRef.current = () => focusMenuEntry(menuRef.current, "first");
		setPlusSubmenu(key);
	}, []);

	const closePlusSubmenu = useCallback(() => {
		if (!plusSubmenu) return false;
		const prev = plusSubmenu;
		pendingFocusRef.current = () => focusSubmenuTrigger(menuRef.current, prev);
		setPlusSubmenu(null);
		return true;
	}, [plusSubmenu]);

	const closeSettingsSubmenu = useCallback(() => {
		if (!settingsSubmenu) return false;
		const prev = settingsSubmenu;
		pendingFocusRef.current = () => focusSubmenuTrigger(menuRef.current, prev);
		setSettingsSubmenu(null);
		return true;
	}, [settingsSubmenu]);

	const handleEscape = useCallback(() => {
		if (openMenu === "plus" && plusSubmenu) {
			closePlusSubmenu();
			return;
		}
		if (openMenu === "settings" && settingsSubmenu) {
			closeSettingsSubmenu();
			return;
		}
		closeAllMenus(true);
	}, [closeAllMenus, closePlusSubmenu, closeSettingsSubmenu, openMenu, plusSubmenu, settingsSubmenu]);

	const onMenuKeyDown = useCallback(
		(e: ReactKeyboardEvent<HTMLDivElement>) => {
			handleMenuKeyDown(e.nativeEvent, menuRef.current, {
				onEscape: handleEscape,
				onTab: () => closeAllMenus(false),
				onOpenSubmenu: (key) => {
					if (openMenu === "plus") openPlusSubmenu(key);
					else if (openMenu === "settings") {
						pendingFocusRef.current = () => focusInlineSubmenuEntry(menuRef.current);
						setSettingsSubmenu(key);
					}
				},
				onCloseSubmenu: () => {
					if (openMenu === "plus") return closePlusSubmenu();
					if (openMenu === "settings") return closeSettingsSubmenu();
					return false;
				},
			});
		},
		[closeAllMenus, closePlusSubmenu, closeSettingsSubmenu, handleEscape, openMenu, openPlusSubmenu],
	);

	useEffect(() => {
		const run = pendingFocusRef.current;
		if (run) {
			pendingFocusRef.current = null;
			run();
		}
	}, [openMenu, plusSubmenu, settingsSubmenu]);

	useEffect(() => watchReducedMotion(setReduced), []);
	useEffect(() => () => window.clearTimeout(waveTimerRef.current), []);

	useEffect(() => {
		if (!openMenu) return;
		const onPointerDown = (e: PointerEvent) => {
			if (rootRef.current?.contains(e.target as Node)) return;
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
	}, [closeAllMenus, handleEscape, openMenu]);

	const syncHeight = useCallback(() => {
		const el = textareaRef.current;
		if (!el) return;
		el.style.height = "auto";
		el.style.height = `${Math.min(el.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
	}, []);

	const hasValue = value.trim() !== "";

	const handleSend = useCallback(() => {
		const trimmed = value.trim();
		if (!trimmed) return;
		nextIdRef.current += 1;
		setMessages((prev) => [...prev, { id: nextIdRef.current, text: trimmed }]);
		onSend?.(trimmed, { agent, settings });
		setValue("");
		requestAnimationFrame(() => {
			if (textareaRef.current) textareaRef.current.style.height = "auto";
			messagesRef.current?.scrollTo({
				top: messagesRef.current.scrollHeight,
				behavior: reduced ? "auto" : "smooth",
			});
		});
		if (!reduced) {
			setWaveRun((r) => r + 1);
			window.clearTimeout(waveTimerRef.current);
			waveTimerRef.current = window.setTimeout(() => setWaveRun(0), WAVE_DURATION_MS);
		}
	}, [agent, onSend, reduced, settings, value]);

	const openPopover = (which: AIInputMenuKind, el: HTMLElement, edge?: MenuFocusEdge) => {
		const rect = el.getBoundingClientRect();
		setMenuSide(window.innerHeight - rect.bottom < 190 ? "top" : "bottom");
		setPlusSubmenu(null);
		setSettingsSubmenu(null);
		const targetEdge = edge ?? (which === "agent" ? "checked" : "first");
		pendingFocusRef.current = () => focusMenuEntry(menuRef.current, targetEdge);
		setOpenMenu(which);
	};

	const togglePopover = (which: AIInputMenuKind, el: HTMLElement) => {
		if (openMenu === which) {
			closeAllMenus(false);
			return;
		}
		openPopover(which, el);
	};

	const activePlusParent = plusSubmenu ? menuItems.find((i) => i.value === plusSubmenu) : undefined;
	const selectedAgent = agents.find((a) => a.value === agent) ?? agents[0];
	const effortGroup = settingGroups.find((g) => g.id === "effort") ?? settingGroups.find((g) => g.display === "submenu");
	const effortLevel = normalizeEffort(effortGroup ? settings[effortGroup.id] : undefined);

	const updateSetting = (groupId: string, val: string) => {
		const next = { ...settings, [groupId]: val };
		setSettings(next);
		onSettingsChange?.(next);
		closeAllMenus(true);
	};

	const menuPrefix = useId();
	const toggleMenuItem = (itemValue: string, checked: boolean) => {
		setToggles((prev) => ({ ...prev, [itemValue]: checked }));
		onMenuToggle?.(itemValue, checked);
	};

	const renderPlusItem = (item: ChatPlusMenuItem, inSub: boolean) => {
		if (item.type === "separator") return <Separator key={item.value} decorative className="vchat-ai-divider" />;
		if (item.type === "toggle") {
			return (
				<div
					key={item.value}
					className="vchat-ai-menuitem-row"
					onClick={(e) => {
						if ((e.target as HTMLElement | null)?.closest('[role="switch"]')) return;
						toggleMenuItem(item.value, !(toggles[item.value] ?? false));
					}}
				>
					<span className="vchat-ai-menuitem-left">
						<MenuGlyph kind={item.icon} />
						<span>{item.label}</span>
					</span>
					<Switch
						size="sm"
						aria-label={item.label}
						checked={toggles[item.value] ?? false}
						onCheckedChange={(checked) => toggleMenuItem(item.value, checked)}
					/>
				</div>
			);
		}
		if (!inSub && item.items?.length) {
			return (
				<button
					key={item.value}
					type="button"
					className="vchat-ai-menuitem"
					data-submenu-trigger={item.value}
					aria-haspopup="menu"
					onClick={() => openPlusSubmenu(item.value)}
				>
					<span className="vchat-ai-menuitem-left">
						<MenuGlyph kind={item.icon} />
						<span>{item.label}</span>
					</span>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
						<path d="m9 18 6-6-6-6" />
					</svg>
				</button>
			);
		}
		return (
			<button
				key={item.value}
				type="button"
				role="menuitem"
				className="vchat-ai-menuitem"
				onClick={() => {
					onMenuSelect?.(item.value);
					closeAllMenus(true);
				}}
			>
				<span className="vchat-ai-menuitem-left">
					<MenuGlyph kind={item.icon} />
					<span>{item.label}</span>
				</span>
				{item.shortcut ? <span className="vchat-muted">{item.shortcut}</span> : null}
			</button>
		);
	};

	return (
		<div className="vchat-ai" ref={rootRef}>
			{showMessages && messages.length > 0 ? (
				<div className="vchat-ai-messages" role="log" aria-live="polite" ref={messagesRef}>
					{messages.map((m) => (
						<div key={m.id} className="vchat-ai-msg">
							{m.text}
						</div>
					))}
				</div>
			) : null}

			<div className="vchat-ai-box">
				{waveRun > 0 ? (
					<div key={waveRun} className="vchat-ai-wave" aria-hidden="true">
						<div className="vchat-ai-wave-band" />
					</div>
				) : null}

				<textarea
					ref={textareaRef}
					rows={1}
					aria-label="Message"
					className="vchat-ai-textarea"
					placeholder={placeholder}
					value={value}
					onChange={(e) => {
						setValue(e.target.value);
						syncHeight();
					}}
					onKeyDown={(e) => {
						if (isComposing(e.nativeEvent)) return;
						if (e.key === "Enter" && !e.shiftKey) {
							e.preventDefault();
							handleSend();
						}
					}}
				/>

				<div className="vchat-ai-bar">
					{menuItems.length > 0 ? (
						<div className="vchat-ai-anchor">
							<button
								ref={plusTriggerRef}
								type="button"
								className="vchat-ai-iconbtn"
								aria-label="More options"
								aria-haspopup="menu"
								aria-expanded={openMenu === "plus"}
								aria-controls={openMenu === "plus" ? `${menuPrefix}-plus` : undefined}
								onClick={(e) => togglePopover("plus", e.currentTarget)}
								onKeyDown={(e) =>
									handleTriggerKeyDown(e.nativeEvent, openMenu === "plus", (edge) =>
										openPopover("plus", e.currentTarget, edge),
									)
								}
							>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
									<path d="M5 12h14M12 5v14" />
								</svg>
							</button>
							{openMenu === "plus" ? (
								<div
									id={`${menuPrefix}-plus`}
									ref={menuRef}
									className="vchat-ai-popover"
									data-side={menuSide}
									data-align="start"
									role="menu"
									aria-label="More options"
									tabIndex={-1}
									onKeyDown={onMenuKeyDown}
								>
									{activePlusParent ? (
										<>
											<button
												type="button"
												className="vchat-ai-menuitem"
												onClick={() => closePlusSubmenu()}
											>
												<span className="vchat-ai-menuitem-left">
													<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
														<path d="m15 18-6-6 6-6" />
													</svg>
													<span>{activePlusParent.label}</span>
												</span>
											</button>
											<Separator decorative className="vchat-ai-divider" />
											{(activePlusParent.items ?? []).map((item) => renderPlusItem(item, true))}
										</>
									) : (
										menuItems.map((item) => renderPlusItem(item, false))
									)}
								</div>
							) : null}
						</div>
					) : (
						<button
							type="button"
							className="vchat-ai-iconbtn"
							aria-label="Add attachment"
							onClick={onPlusClick}
						>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
								<path d="M5 12h14M12 5v14" />
							</svg>
						</button>
					)}

					{agents.length > 0 ? (
						<div className="vchat-ai-anchor">
							<button
								ref={agentTriggerRef}
								type="button"
								className="vchat-ai-chip"
								aria-label="Select agent"
								aria-haspopup="menu"
								aria-expanded={openMenu === "agent"}
								aria-controls={openMenu === "agent" ? `${menuPrefix}-agent` : undefined}
								onClick={(e) => togglePopover("agent", e.currentTarget)}
								onKeyDown={(e) =>
									handleTriggerKeyDown(e.nativeEvent, openMenu === "agent", (edge) =>
										openPopover("agent", e.currentTarget, edge),
									)
								}
							>
								<span className="vchat-ai-chip-label">{selectedAgent?.label}</span>
								<svg className="vchat-ai-chev" data-open={openMenu === "agent"} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
									<path d="m6 9 6 6 6-6" />
								</svg>
							</button>
							{openMenu === "agent" ? (
								<div
									id={`${menuPrefix}-agent`}
									ref={menuRef}
									className="vchat-ai-popover"
									data-side={menuSide}
									data-align="start"
									role="menu"
									aria-label="Select agent"
									tabIndex={-1}
									onKeyDown={onMenuKeyDown}
								>
									{agents.map((opt) => (
										<button
											key={opt.value}
											type="button"
											role="menuitemradio"
											aria-checked={opt.value === selectedAgent?.value}
											className="vchat-ai-menuitem"
											onClick={() => {
												setAgent(opt.value);
												onAgentChange?.(opt.value);
												closeAllMenus(true);
											}}
										>
											<span>{opt.label}</span>
											{opt.value === selectedAgent?.value ? (
												<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
													<path d="M20 6 9 17l-5-5" />
												</svg>
											) : null}
										</button>
									))}
								</div>
							) : null}
						</div>
					) : null}

					<div className="vchat-ai-right">
						{settingGroups.length > 0 || menuActions.length > 0 ? (
							<div className="vchat-ai-anchor">
								<button
									ref={settingsTriggerRef}
									type="button"
									className="vchat-ai-settings-btn"
									aria-label="Select settings"
									aria-haspopup="menu"
									aria-expanded={openMenu === "settings"}
									aria-controls={openMenu === "settings" ? `${menuPrefix}-settings` : undefined}
									onClick={(e) => togglePopover("settings", e.currentTarget)}
									onKeyDown={(e) =>
										handleTriggerKeyDown(e.nativeEvent, openMenu === "settings", (edge) =>
											openPopover("settings", e.currentTarget, edge),
										)
									}
								>
									<EffortBars level={effortLevel} />
									{settingGroups.map((g, idx) => (
										<span key={g.id} className={idx === 0 ? "vchat-ai-settings-text" : "vchat-ai-settings-sub"}>
											{getSettingOption(g, settings[g.id] ?? "")?.label}
										</span>
									))}
									<svg className="vchat-ai-chev" data-open={openMenu === "settings"} width="10" height="10" viewBox="0 0 14 14" fill="none" aria-hidden="true">
										<path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</button>
								{openMenu === "settings" ? (
									<div
										id={`${menuPrefix}-settings`}
										ref={menuRef}
										className="vchat-ai-popover"
										data-side={menuSide}
										data-align="end"
										role="menu"
										aria-label="Prompt settings"
										tabIndex={-1}
										onKeyDown={onMenuKeyDown}
									>
										{menuActions.map((act) => (
											<button
												key={act.id}
												type="button"
												role="menuitem"
												className="vchat-ai-menuitem"
												onClick={() => {
													onMenuSelect?.(act.id);
													closeAllMenus(true);
												}}
											>
												<span className="vchat-ai-menuitem-left">
													<MenuGlyph kind={act.icon} />
													<span>{act.label}</span>
												</span>
											</button>
										))}
										{menuActions.length > 0 && settingGroups.length > 0 ? <Separator decorative className="vchat-ai-divider" /> : null}
										{settingGroups
											.filter((g) => g.display === "featured")
											.map((g) => {
												const cur = getSettingOption(g, settings[g.id] ?? "");
												if (!cur) return null;
												return (
													<div key={`${g.id}-feat`} className="vchat-ai-featured">
														<div>
															<p className="vchat-ai-featured-title">{cur.label}</p>
															{cur.description ? <p className="vchat-ai-featured-desc">{cur.description}</p> : null}
														</div>
														<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
															<path d="M20 6 9 17l-5-5" />
														</svg>
													</div>
												);
											})}
										{settingGroups
											.filter((g) => g.display === "submenu")
											.map((g) => {
												const subKey = g.id;
												const isOpen = settingsSubmenu === subKey;
												return (
													<div key={g.id}>
														<Separator decorative className="vchat-ai-divider" />
														<button
															type="button"
															className="vchat-ai-menuitem"
															data-submenu-trigger={subKey}
															aria-expanded={isOpen}
															onClick={() => setSettingsSubmenu(isOpen ? null : subKey)}
														>
															<span>{g.label}</span>
															<span className="vchat-ai-menuitem-left">
																<span className="vchat-muted">{getSettingOption(g, settings[g.id] ?? "")?.label}</span>
																<svg className="vchat-ai-chev vchat-ai-chev-right" data-open={isOpen} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
																	<path d="m9 18 6-6-6-6" />
																</svg>
															</span>
														</button>
														{isOpen ? (
															<div className="vchat-ai-inline-sub">
																{g.options.map((opt) => (
																	<button
																		key={opt.value}
																		type="button"
																		role="menuitemradio"
																		aria-checked={settings[g.id] === opt.value}
																		className="vchat-ai-menuitem"
																		onClick={() => updateSetting(g.id, opt.value)}
																	>
																		<span>{opt.label}</span>
																		{settings[g.id] === opt.value ? (
																			<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
																				<path d="M20 6 9 17l-5-5" />
																			</svg>
																		) : null}
																	</button>
																))}
															</div>
														) : null}
													</div>
												);
											})}
										{settingGroups
											.filter((g) => g.moreMenuLabel)
											.map((g) => {
												const subKey = `${g.id}-more`;
												const isOpen = settingsSubmenu === subKey;
												return (
													<div key={subKey}>
														<Separator decorative className="vchat-ai-divider" />
														<button
															type="button"
															className="vchat-ai-menuitem"
															data-submenu-trigger={subKey}
															aria-expanded={isOpen}
															onClick={() => setSettingsSubmenu(isOpen ? null : subKey)}
														>
															<span>{g.moreMenuLabel}</span>
															<svg className="vchat-ai-chev vchat-ai-chev-right" data-open={isOpen} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
																<path d="m9 18 6-6-6-6" />
															</svg>
														</button>
														{isOpen ? (
															<div className="vchat-ai-inline-sub">
																{g.options.map((opt) => (
																	<button
																		key={opt.value}
																		type="button"
																		role="menuitemradio"
																		aria-checked={settings[g.id] === opt.value}
																		className="vchat-ai-menuitem"
																		onClick={() => updateSetting(g.id, opt.value)}
																	>
																		<span>{opt.label}</span>
																		{settings[g.id] === opt.value ? (
																			<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
																				<path d="M20 6 9 17l-5-5" />
																			</svg>
																		) : null}
																	</button>
																))}
															</div>
														) : null}
													</div>
												);
											})}
									</div>
								) : null}
							</div>
						) : null}

						<button
							type="button"
							className="vchat-ai-iconbtn vchat-ai-mic"
							aria-label="Use voice input"
							onClick={onMicClick}
						>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
								<path d="M19 10v2a7 7 0 0 1-14 0v-2" />
								<line x1="12" x2="12" y1="19" y2="22" />
							</svg>
						</button>

						<button
							type="button"
							className="vchat-ai-send"
							aria-label="Send message"
							disabled={!hasValue}
							onClick={handleSend}
						>
							<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<path d="m5 12 7-7 7 7" />
								<path d="M12 19V5" />
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
