<script setup lang="ts">
import { Separator } from "@valar/vue-ui/separator";
import { Switch } from "@valar/vue-ui/switch";
import { isComposing } from "../../../keyboard";
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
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

const props = withDefaults(
	defineProps<{
		agents?: ChatAgentOption[];
		defaultAgent?: string;
		settingGroups?: ChatSettingGroup[];
		defaultSettings?: Record<string, string>;
		menuActions?: ChatMenuAction[];
		menuItems?: ChatPlusMenuItem[];
		placeholder?: string;
		showMessages?: boolean;
	}>(),
	{
		agents: () => [],
		settingGroups: () => [],
		menuActions: () => [],
		menuItems: () => [],
		placeholder: "Ask for follow-up changes",
		showMessages: true,
	},
);

const emit = defineEmits<{
	send: [message: string, meta: { agent: string; settings: Record<string, string> }];
	micClick: [];
	plusClick: [];
	menuSelect: [value: string];
	menuToggle: [value: string, checked: boolean];
	agentChange: [value: string];
	settingsChange: [settings: Record<string, string>];
}>();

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

const value = ref("");
const messages = ref<Array<{ id: number; text: string }>>([]);
const waveRun = ref(0);
const agent = ref(props.defaultAgent ?? props.agents[0]?.value ?? "");
const settings = ref<Record<string, string>>(getDefaultSettings(props.settingGroups, props.defaultSettings));
const toggles = ref<Record<string, boolean>>(initToggles(props.menuItems));
const openMenu = ref<"plus" | "agent" | "settings" | null>(null);
const menuSide = ref<"top" | "bottom">("top");
const plusSubmenu = ref<string | null>(null);
const settingsSubmenu = ref<string | null>(null);
const reduced = ref(isReducedMotion());

const rootRef = ref<HTMLDivElement | null>(null);
const textareaRef = ref<HTMLTextAreaElement | null>(null);
const messagesRef = ref<HTMLDivElement | null>(null);
const plusTriggerRef = ref<HTMLButtonElement | null>(null);
const agentTriggerRef = ref<HTMLButtonElement | null>(null);
const settingsTriggerRef = ref<HTMLButtonElement | null>(null);
const menuRef = ref<HTMLDivElement | null>(null);
let nextId = 0;
let waveTimer: number | undefined;
let stopMotion: (() => void) | undefined;
const menuPrefix = `vchat-ai-${Math.random().toString(36).slice(2, 7)}`;

function onToggleRowClick(e: MouseEvent, item: ChatPlusMenuItem) {
	if ((e.target as HTMLElement | null)?.closest('[role="switch"]')) return;
	updateToggle(item, !(toggles.value[item.value] ?? false));
}

function getTrigger(kind: AIInputMenuKind | null): HTMLButtonElement | null {
	if (kind === "plus") return plusTriggerRef.value;
	if (kind === "agent") return agentTriggerRef.value;
	if (kind === "settings") return settingsTriggerRef.value;
	return null;
}

function closeAllMenus(restoreFocus = false) {
	const prev = openMenu.value;
	openMenu.value = null;
	plusSubmenu.value = null;
	settingsSubmenu.value = null;
	if (restoreFocus && prev) {
		nextTick(() => getTrigger(prev)?.focus());
	}
}

function openPlusSubmenu(key: string) {
	plusSubmenu.value = key;
	nextTick(() => focusMenuEntry(menuRef.value, "first"));
}

function closePlusSubmenu() {
	const prev = plusSubmenu.value;
	if (!prev) return false;
	plusSubmenu.value = null;
	nextTick(() => focusSubmenuTrigger(menuRef.value, prev));
	return true;
}

function closeSettingsSubmenu() {
	const prev = settingsSubmenu.value;
	if (!prev) return false;
	settingsSubmenu.value = null;
	nextTick(() => focusSubmenuTrigger(menuRef.value, prev));
	return true;
}

function handleEscape() {
	if (openMenu.value === "plus" && plusSubmenu.value) {
		closePlusSubmenu();
		return;
	}
	if (openMenu.value === "settings" && settingsSubmenu.value) {
		closeSettingsSubmenu();
		return;
	}
	closeAllMenus(true);
}

function onMenuKeyDown(e: KeyboardEvent) {
	handleMenuKeyDown(e, menuRef.value, {
		onEscape: handleEscape,
		onTab: () => closeAllMenus(false),
		onOpenSubmenu: (key) => {
			if (openMenu.value === "plus") openPlusSubmenu(key);
			else if (openMenu.value === "settings") {
				settingsSubmenu.value = key;
				nextTick(() => focusInlineSubmenuEntry(menuRef.value));
			}
		},
		onCloseSubmenu: () => {
			if (openMenu.value === "plus") return closePlusSubmenu();
			if (openMenu.value === "settings") return closeSettingsSubmenu();
			return false;
		},
	});
}

onMounted(() => {
	stopMotion = watchReducedMotion((v) => (reduced.value = v));
});

onUnmounted(() => {
	stopMotion?.();
	if (waveTimer !== undefined) window.clearTimeout(waveTimer);
	document.removeEventListener("pointerdown", onPointerDown);
	document.removeEventListener("keydown", onKeyDown);
});

function onPointerDown(e: PointerEvent) {
	if (rootRef.value?.contains(e.target as Node)) return;
	closeAllMenus(false);
}

function onKeyDown(e: KeyboardEvent) {
	if (e.key !== "Escape" || isComposing(e)) return;
	e.preventDefault();
	handleEscape();
}

watch(openMenu, (cur) => {
	if (cur) {
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
	} else {
		document.removeEventListener("pointerdown", onPointerDown);
		document.removeEventListener("keydown", onKeyDown);
	}
});

const hasValue = computed(() => value.value.trim() !== "");
const activePlusParent = computed(() =>
	plusSubmenu.value ? props.menuItems.find((i) => i.value === plusSubmenu.value) : undefined,
);
const currentPlusItems = computed(() =>
	activePlusParent.value ? (activePlusParent.value.items ?? []) : props.menuItems,
);
const selectedAgent = computed(() => props.agents.find((a) => a.value === agent.value) ?? props.agents[0]);
const effortGroup = computed(
	() => props.settingGroups.find((g) => g.id === "effort") ?? props.settingGroups.find((g) => g.display === "submenu"),
);
const effortLevel = computed(() =>
	normalizeEffort(effortGroup.value ? settings.value[effortGroup.value.id] : undefined),
);
const effortBars = computed(() =>
	effortLevel.value === "low"
		? [3.25, 4.75, 0]
		: effortLevel.value === "high"
			? [4.5, 7.5, 10.5]
			: [4.5, 7.5, 0],
);
const barXs = [1.5, 5.75, 10];
const featuredGroups = computed(() => props.settingGroups.filter((g) => g.display === "featured"));
const submenuGroups = computed(() => props.settingGroups.filter((g) => g.display === "submenu"));
const moreGroups = computed(() => props.settingGroups.filter((g) => Boolean(g.moreMenuLabel)));

function syncHeight() {
	const el = textareaRef.value;
	if (!el) return;
	el.style.height = "auto";
	el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
}

function handleSend() {
	const trimmed = value.value.trim();
	if (!trimmed) return;
	nextId += 1;
	messages.value = [...messages.value, { id: nextId, text: trimmed }];
	emit("send", trimmed, { agent: agent.value, settings: { ...settings.value } });
	value.value = "";
	requestAnimationFrame(() => {
		if (textareaRef.value) textareaRef.value.style.height = "auto";
		messagesRef.value?.scrollTo({
			top: messagesRef.value.scrollHeight,
			behavior: reduced.value ? "auto" : "smooth",
		});
	});
	if (!reduced.value) {
		waveRun.value += 1;
		window.clearTimeout(waveTimer);
		waveTimer = window.setTimeout(() => (waveRun.value = 0), 900);
	}
}

function handleTextareaKeydown(e: KeyboardEvent) {
	if (isComposing(e)) return;
	if (e.key === "Enter" && !e.shiftKey) {
		e.preventDefault();
		handleSend();
	}
}

function openPopover(which: AIInputMenuKind, el: HTMLElement, edge?: MenuFocusEdge) {
	const rect = el.getBoundingClientRect();
	menuSide.value = window.innerHeight - rect.bottom < 190 ? "top" : "bottom";
	plusSubmenu.value = null;
	settingsSubmenu.value = null;
	openMenu.value = which;
	const targetEdge = edge ?? (which === "agent" ? "checked" : "first");
	nextTick(() => focusMenuEntry(menuRef.value, targetEdge));
}

function togglePopover(which: AIInputMenuKind, event: MouseEvent) {
	if (openMenu.value === which) {
		closeAllMenus(false);
		return;
	}
	openPopover(which, event.currentTarget as HTMLElement);
}

function onTriggerKeyDown(which: AIInputMenuKind, event: KeyboardEvent) {
	handleTriggerKeyDown(event, openMenu.value === which, (edge) =>
		openPopover(which, event.currentTarget as HTMLElement, edge),
	);
}

function updateToggle(item: ChatPlusMenuItem, checked: boolean) {
	toggles.value = { ...toggles.value, [item.value]: checked };
	emit("menuToggle", item.value, checked);
}

function selectPlusAction(item: ChatPlusMenuItem) {
	emit("menuSelect", item.value);
	closeAllMenus(true);
}

function updateSetting(groupId: string, val: string) {
	const next = { ...settings.value, [groupId]: val };
	settings.value = next;
	emit("settingsChange", next);
	closeAllMenus(true);
}
</script>

<template>
	<div ref="rootRef" class="vchat-ai">
		<div v-if="showMessages && messages.length > 0" ref="messagesRef" class="vchat-ai-messages" role="log" aria-live="polite">
			<div v-for="m in messages" :key="m.id" class="vchat-ai-msg">{{ m.text }}</div>
		</div>

		<div class="vchat-ai-box">
			<div v-if="waveRun > 0" :key="waveRun" class="vchat-ai-wave" aria-hidden="true">
				<div class="vchat-ai-wave-band" />
			</div>

			<textarea
				ref="textareaRef"
				v-model="value"
				rows="1"
				aria-label="Message"
				class="vchat-ai-textarea"
				:placeholder="placeholder"
				@input="syncHeight"
				@keydown="handleTextareaKeydown"
			/>

			<div class="vchat-ai-bar">
				<div v-if="menuItems.length > 0" class="vchat-ai-anchor">
					<button
						ref="plusTriggerRef"
						type="button"
						class="vchat-ai-iconbtn"
						aria-label="More options"
						aria-haspopup="menu"
						:aria-expanded="openMenu === 'plus'"
						:aria-controls="openMenu === 'plus' ? `${menuPrefix}-plus` : undefined"
						@click="togglePopover('plus', $event)"
						@keydown="onTriggerKeyDown('plus', $event)"
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
							<path d="M5 12h14M12 5v14" />
						</svg>
					</button>
					<div
						v-if="openMenu === 'plus'"
						:id="`${menuPrefix}-plus`"
						ref="menuRef"
						class="vchat-ai-popover"
						:data-side="menuSide"
						data-align="start"
						role="menu"
						aria-label="More options"
						tabindex="-1"
						@keydown="onMenuKeyDown"
					>
						<template v-if="activePlusParent">
							<button type="button" class="vchat-ai-menuitem" @click="closePlusSubmenu">
								<span class="vchat-ai-menuitem-left">
									<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
										<path d="m15 18-6-6 6-6" />
									</svg>
									<span>{{ activePlusParent.label }}</span>
								</span>
							</button>
							<Separator decorative class="vchat-ai-divider" />
						</template>

						<template v-for="item in currentPlusItems" :key="item.value">
							<Separator v-if="item.type === 'separator'" decorative class="vchat-ai-divider" />
							<div v-else-if="item.type === 'toggle'" class="vchat-ai-menuitem-row" @click="(e) => onToggleRowClick(e, item)">
								<span class="vchat-ai-menuitem-left">
									<span>{{ item.label }}</span>
								</span>
								<Switch
									size="sm"
									:aria-label="item.label"
									:model-value="toggles[item.value] ?? false"
									@update:model-value="(v) => updateToggle(item, Boolean(v))"
								/>
							</div>
							<button
								v-else-if="!activePlusParent && item.items?.length"
								type="button"
								class="vchat-ai-menuitem"
								:data-submenu-trigger="item.value"
								aria-haspopup="menu"
								@click="openPlusSubmenu(item.value)"
							>
								<span class="vchat-ai-menuitem-left">
									<span>{{ item.label }}</span>
								</span>
								<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
									<path d="m9 18 6-6-6-6" />
								</svg>
							</button>
							<button
								v-else
								type="button"
								role="menuitem"
								class="vchat-ai-menuitem"
								@click="selectPlusAction(item)"
							>
								<span class="vchat-ai-menuitem-left">
									<span>{{ item.label }}</span>
								</span>
								<span v-if="item.shortcut" class="vchat-muted">{{ item.shortcut }}</span>
							</button>
						</template>
					</div>
				</div>
				<button v-else type="button" class="vchat-ai-iconbtn" aria-label="Add attachment" @click="emit('plusClick')">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
						<path d="M5 12h14M12 5v14" />
					</svg>
				</button>

				<div v-if="agents.length > 0" class="vchat-ai-anchor">
					<button
						ref="agentTriggerRef"
						type="button"
						class="vchat-ai-chip"
						aria-label="Select agent"
						aria-haspopup="menu"
						:aria-expanded="openMenu === 'agent'"
						:aria-controls="openMenu === 'agent' ? `${menuPrefix}-agent` : undefined"
						@click="togglePopover('agent', $event)"
						@keydown="onTriggerKeyDown('agent', $event)"
					>
						<span class="vchat-ai-chip-label">{{ selectedAgent?.label }}</span>
						<svg class="vchat-ai-chev" :data-open="openMenu === 'agent'" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
							<path d="m6 9 6 6 6-6" />
						</svg>
					</button>
					<div
						v-if="openMenu === 'agent'"
						:id="`${menuPrefix}-agent`"
						ref="menuRef"
						class="vchat-ai-popover"
						:data-side="menuSide"
						data-align="start"
						role="menu"
						aria-label="Select agent"
						tabindex="-1"
						@keydown="onMenuKeyDown"
					>
						<button
							v-for="opt in agents"
							:key="opt.value"
							type="button"
							role="menuitemradio"
							:aria-checked="opt.value === selectedAgent?.value"
							class="vchat-ai-menuitem"
							@click="() => { agent = opt.value; emit('agentChange', opt.value); closeAllMenus(true); }"
						>
							<span>{{ opt.label }}</span>
							<svg v-if="opt.value === selectedAgent?.value" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
								<path d="M20 6 9 17l-5-5" />
							</svg>
						</button>
					</div>
				</div>

				<div class="vchat-ai-right">
					<div v-if="settingGroups.length > 0 || menuActions.length > 0" class="vchat-ai-anchor">
						<button
							ref="settingsTriggerRef"
							type="button"
							class="vchat-ai-settings-btn"
							aria-label="Select settings"
							aria-haspopup="menu"
							:aria-expanded="openMenu === 'settings'"
							:aria-controls="openMenu === 'settings' ? `${menuPrefix}-settings` : undefined"
							@click="togglePopover('settings', $event)"
							@keydown="onTriggerKeyDown('settings', $event)"
						>
							<svg class="vchat-ai-effort" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<rect
									v-for="(h, i) in effortBars"
									:key="barXs[i]"
									:x="barXs[i]"
									:y="12.5 - h"
									width="2.5"
									:height="h"
									rx="1"
									fill="currentColor"
									:opacity="h > 0 ? 1 : 0"
								/>
							</svg>
							<span
								v-for="(g, idx) in settingGroups"
								:key="g.id"
								:class="idx === 0 ? 'vchat-ai-settings-text' : 'vchat-ai-settings-sub'"
							>
								{{ getSettingOption(g, settings[g.id] ?? '')?.label }}
							</span>
							<svg class="vchat-ai-chev" :data-open="openMenu === 'settings'" width="10" height="10" viewBox="0 0 14 14" fill="none" aria-hidden="true">
								<path d="M3.5 5.25L7 8.75L10.5 5.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</button>
						<div
							v-if="openMenu === 'settings'"
							:id="`${menuPrefix}-settings`"
							ref="menuRef"
							class="vchat-ai-popover"
							:data-side="menuSide"
							data-align="end"
							role="menu"
							aria-label="Prompt settings"
							tabindex="-1"
							@keydown="onMenuKeyDown"
						>
							<button
								v-for="act in menuActions"
								:key="act.id"
								type="button"
								role="menuitem"
								class="vchat-ai-menuitem"
								@click="() => { emit('menuSelect', act.id); closeAllMenus(true); }"
							>
								<span>{{ act.label }}</span>
							</button>
							<Separator v-if="menuActions.length > 0 && settingGroups.length > 0" decorative class="vchat-ai-divider" />
							<template v-for="g in featuredGroups" :key="`${g.id}-feat`">
								<div v-if="getSettingOption(g, settings[g.id] ?? '')" class="vchat-ai-featured">
									<div>
										<p class="vchat-ai-featured-title">{{ getSettingOption(g, settings[g.id] ?? '')?.label }}</p>
										<p v-if="getSettingOption(g, settings[g.id] ?? '')?.description" class="vchat-ai-featured-desc">
											{{ getSettingOption(g, settings[g.id] ?? '')?.description }}
										</p>
									</div>
									<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
										<path d="M20 6 9 17l-5-5" />
									</svg>
								</div>
							</template>
							<template v-for="g in submenuGroups" :key="g.id">
								<Separator decorative class="vchat-ai-divider" />
								<button
									type="button"
									class="vchat-ai-menuitem"
									:data-submenu-trigger="g.id"
									:aria-expanded="settingsSubmenu === g.id"
									@click="settingsSubmenu = settingsSubmenu === g.id ? null : g.id"
								>
									<span>{{ g.label }}</span>
									<span class="vchat-ai-menuitem-left">
										<span class="vchat-muted">{{ getSettingOption(g, settings[g.id] ?? '')?.label }}</span>
										<svg class="vchat-ai-chev vchat-ai-chev-right" :data-open="settingsSubmenu === g.id" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
											<path d="m9 18 6-6-6-6" />
										</svg>
									</span>
								</button>
								<div v-if="settingsSubmenu === g.id" class="vchat-ai-inline-sub">
									<button
										v-for="opt in g.options"
										:key="opt.value"
										type="button"
										role="menuitemradio"
										:aria-checked="settings[g.id] === opt.value"
										class="vchat-ai-menuitem"
										@click="updateSetting(g.id, opt.value)"
									>
										<span>{{ opt.label }}</span>
										<svg v-if="settings[g.id] === opt.value" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
											<path d="M20 6 9 17l-5-5" />
										</svg>
									</button>
								</div>
							</template>
							<template v-for="g in moreGroups" :key="`${g.id}-more`">
								<Separator decorative class="vchat-ai-divider" />
								<button
									type="button"
									class="vchat-ai-menuitem"
									:data-submenu-trigger="`${g.id}-more`"
									:aria-expanded="settingsSubmenu === `${g.id}-more`"
									@click="settingsSubmenu = settingsSubmenu === `${g.id}-more` ? null : `${g.id}-more`"
								>
									<span>{{ g.moreMenuLabel }}</span>
									<svg class="vchat-ai-chev vchat-ai-chev-right" :data-open="settingsSubmenu === `${g.id}-more`" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
										<path d="m9 18 6-6-6-6" />
									</svg>
								</button>
								<div v-if="settingsSubmenu === `${g.id}-more`" class="vchat-ai-inline-sub">
									<button
										v-for="opt in g.options"
										:key="opt.value"
										type="button"
										role="menuitemradio"
										:aria-checked="settings[g.id] === opt.value"
										class="vchat-ai-menuitem"
										@click="updateSetting(g.id, opt.value)"
									>
										<span>{{ opt.label }}</span>
										<svg v-if="settings[g.id] === opt.value" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
											<path d="M20 6 9 17l-5-5" />
										</svg>
									</button>
								</div>
							</template>
						</div>
					</div>

					<button type="button" class="vchat-ai-iconbtn vchat-ai-mic" aria-label="Use voice input" @click="emit('micClick')">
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
						:disabled="!hasValue"
						@click="handleSend"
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
</template>
