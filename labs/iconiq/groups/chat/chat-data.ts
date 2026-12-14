export type ChatCase = string;

export function getChatCase(): ChatCase {
	return new URLSearchParams(location.search).get("case") || "default";
}

export function isReducedMotion(): boolean {
	if (typeof window === "undefined") return false;
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export function watchReducedMotion(onChange: (reduced: boolean) => void): () => void {
	if (typeof window === "undefined") return () => {};
	const media = window.matchMedia("(prefers-reduced-motion: reduce)");
	const sync = () => onChange(isReducedMotion());
	sync();
	media.addEventListener("change", sync);
	const observer = new MutationObserver(sync);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"],
	});
	return () => {
		media.removeEventListener("change", sync);
		observer.disconnect();
	};
}

// ─── AI Input shared data ────────────────────────────────────────────────────

export interface ChatAgentOption {
	value: string;
	label: string;
}

export interface ChatSettingOption {
	value: string;
	label: string;
	description?: string;
}

export interface ChatSettingGroup {
	id: string;
	label: string;
	options: ChatSettingOption[];
	display?: "featured" | "submenu";
	moreMenuLabel?: string;
}

export interface ChatMenuAction {
	id: string;
	label: string;
	icon?: "spark" | "eraser";
}

export interface ChatPlusMenuItem {
	value: string;
	label?: string;
	icon?: "paperclip" | "image" | "globe" | "code" | "sparkles" | "sliders";
	type?: "action" | "toggle" | "separator";
	defaultChecked?: boolean;
	shortcut?: string;
	items?: ChatPlusMenuItem[];
}

export type EffortLevel = "low" | "medium" | "high";

export const AI_INPUT_AGENTS: ChatAgentOption[] = [
	{ value: "architect", label: "Architect" },
	{ value: "coder", label: "Coder" },
	{ value: "reviewer", label: "Reviewer" },
];

export const AI_INPUT_SETTING_GROUPS: ChatSettingGroup[] = [
	{
		id: "model",
		label: "Model",
		display: "featured",
		moreMenuLabel: "More models",
		options: [
			{
				value: "valar-pro",
				label: "Valar Pro",
				description: "Balanced reasoning and coding",
			},
			{
				value: "valar-fast",
				label: "Valar Fast",
				description: "Low-latency quick edits",
			},
			{
				value: "valar-deep",
				label: "Valar Deep",
				description: "Extended multi-step analysis",
			},
		],
	},
	{
		id: "effort",
		label: "Effort",
		display: "submenu",
		options: [
			{ value: "low", label: "Low" },
			{ value: "medium", label: "Medium" },
			{ value: "high", label: "High" },
		],
	},
];

export const AI_INPUT_DEFAULT_SETTINGS: Record<string, string> = {
	model: "valar-pro",
	effort: "medium",
};

export const AI_INPUT_MENU_ACTIONS: ChatMenuAction[] = [
	{ id: "new-thread", label: "New thread", icon: "spark" },
];

export const AI_INPUT_MENU_ITEMS: ChatPlusMenuItem[] = [
	{ value: "upload-file", label: "Upload file", icon: "paperclip", shortcut: "⌘U" },
	{ value: "add-image", label: "Add image", icon: "image", shortcut: "⌘I" },
	{ value: "sep-1", type: "separator" },
	{ value: "web-search", label: "Web search", icon: "globe", type: "toggle", defaultChecked: true },
	{
		value: "tools",
		label: "Tools",
		icon: "sliders",
		items: [
			{ value: "code-exec", label: "Code runner", icon: "code", type: "toggle", defaultChecked: false },
			{ value: "format-prompt", label: "Refine prompt", icon: "sparkles" },
		],
	},
];

export function getDefaultSettings(
	groups: ChatSettingGroup[],
	defaults?: Record<string, string>,
): Record<string, string> {
	const result: Record<string, string> = {};
	for (const group of groups) {
		const preferred = defaults?.[group.id];
		const exists = group.options.some((opt) => opt.value === preferred);
		result[group.id] = exists && preferred ? preferred : (group.options[0]?.value ?? "");
	}
	return result;
}

export function getSettingOption(group: ChatSettingGroup, value: string): ChatSettingOption | undefined {
	return group.options.find((opt) => opt.value === value);
}

export function normalizeEffort(value?: string): EffortLevel {
	if (value === "low" || value === "medium" || value === "high") return value;
	return "medium";
}

// ─── Message shared data ─────────────────────────────────────────────────────

export interface DemoChatMessage {
	id: string;
	align: "start" | "end";
	author: string;
	avatar: string;
	text: string;
	time: string;
	variant: "default" | "primary" | "ghost";
	animated: boolean;
}

export function getInitialMessages(chatCase: ChatCase): DemoChatMessage[] {
	const isStatic = chatCase === "static";
	const isGhost = chatCase === "ghost";
	return [
		{
			id: "m-1",
			align: "end",
			author: "You",
			avatar: "Y",
			text: "Can you summarize the layout constraints for this panel?",
			time: "10:12",
			variant: "primary",
			animated: !isStatic,
		},
		{
			id: "m-2",
			align: "start",
			author: "Valar",
			avatar: "V",
			text: isGhost
				? "Keep horizontal overflow clipped, align avatars with the bubble base, and skip entrance motion when reduced motion is active."
				: "Keep width fluid from 280px to 450px, use semantic tokens, and keep focus outlines inside component bounds.",
			time: "10:12",
			variant: isGhost ? "ghost" : "default",
			animated: !isStatic,
		},
	];
}

export const NEXT_REPLIES = [
	"Checked all three frameworks: semantic tokens and keyboard focus match.",
	"Reduced motion skips slide-in transitions and renders messages immediately.",
	"Avatar automatically shifts upward when a message footer is present.",
];

export const NEXT_SENT = [
	"Looks clean. Let's verify narrow width too.",
	"Please check dark mode contrast as well.",
	"Confirmed — ready for the next component.",
];

// ─── Reasoning Steps shared data ─────────────────────────────────────────────

export type ReasoningStatus = "pending" | "active" | "done";

export interface ReasoningStepItem {
	id: string;
	label: string;
	description?: string;
	status: ReasoningStatus;
	details?: {
		summary: string;
		lines: string[];
	};
	sources?: Array<{ label: string; href?: string }>;
	image?: { src: string; alt: string; caption: string };
}

export const REASONING_DIAGRAM_URI =
	"data:image/svg+xml," +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="220" height="84" viewBox="0 0 220 84">
			<rect width="220" height="84" rx="8" fill="#18181b"/>
			<rect x="14" y="24" width="52" height="36" rx="6" fill="#27272a" stroke="#52525b"/>
			<rect x="84" y="24" width="52" height="36" rx="6" fill="#27272a" stroke="#71717a"/>
			<rect x="154" y="24" width="52" height="36" rx="6" fill="#27272a" stroke="#a1a1aa"/>
			<path d="M66 42h18M136 42h18" stroke="#a1a1aa" stroke-width="1.5" stroke-linecap="round"/>
			<text x="40" y="46" fill="#e4e4e7" font-family="sans-serif" font-size="10" text-anchor="middle">Parse</text>
			<text x="110" y="46" fill="#e4e4e7" font-family="sans-serif" font-size="10" text-anchor="middle">Plan</text>
			<text x="180" y="46" fill="#e4e4e7" font-family="sans-serif" font-size="10" text-anchor="middle">Verify</text>
		</svg>`,
	);

export function getReasoningSteps(stage: number): ReasoningStepItem[] {
	// stage 0: step 1 done, step 2 active, step 3 pending
	// stage 1: step 1 done, step 2 done, step 3 active
	// stage 2: all done
	const status2: ReasoningStatus = stage >= 1 ? "done" : "active";
	const status3: ReasoningStatus = stage >= 2 ? "done" : stage === 1 ? "active" : "pending";
	return [
		{
			id: "read-spec",
			label: "Inspecting component contract",
			description: "Verified props, keyboard handling, and reduced-motion rules.",
			status: "done",
			sources: [{ label: "DESIGN.md" }, { label: "LABS.md" }],
		},
		{
			id: "map-tokens",
			label: "Mapping semantic tokens",
			description: "Aligned surface, border, and inset focus ring variables.",
			status: status2,
			details: {
				summary: "2 token checks",
				lines: [
					"Surface: var(--card) / var(--muted)",
					"Focus: 1px inset var(--ring)",
				],
			},
		},
		{
			id: "verify-states",
			label: "Validating interactive states",
			description: "Checking collapse height, preview transition, and dark mode.",
			status: status3,
			image: {
				src: REASONING_DIAGRAM_URI,
				alt: "Three-stage pipeline diagram",
				caption: "Local inline SVG preview",
			},
		},
	];
}

// ─── Streaming Text shared data ──────────────────────────────────────────────

export type StreamToken =
	| { type: "word"; value: string }
	| { type: "break"; value: string };

const LINE_BREAKS = /(\n+)/;
const WHITESPACE = /\s+/;

export function tokenizeStreamText(text: string): StreamToken[] {
	const tokens: StreamToken[] = [];
	for (const part of text.split(LINE_BREAKS)) {
		if (part.startsWith("\n")) {
			tokens.push({ type: "break", value: part.length > 1 ? "\n\n" : "\n" });
		} else {
			for (const word of part.split(WHITESPACE)) {
				if (word) tokens.push({ type: "word", value: word });
			}
		}
	}
	return tokens;
}

const GRADIENT_PHASES = 6;

export function streamGradientOffset(index: number): string {
	const cycle = 2 * (GRADIENT_PHASES - 1);
	const step = index % cycle;
	const phase = step < GRADIENT_PHASES ? step : cycle - step;
	return `${(phase / (GRADIENT_PHASES - 1)) * 100}% 50%`;
}

export const STREAMING_SAMPLES = {
	default: [
		"Streaming replies reveal words on a steady clock while a soft highlight fades into the foreground.",
		"Switching text resets the stream immediately so new responses never mix with stale tokens.",
	],
	fast: [
		"Fast mode lowers the word interval to 40ms and hides the trailing cursor dot.",
		"Reduced motion skips the wave completely and triggers completion right away.",
	],
	multiline: [
		"First paragraph establishes the summary.\n\nSecond paragraph preserves blank lines as distinct pacing beats while keeping screen-reader text intact.",
		"Line one checks single breaks.\nLine two verifies paragraph spacing.\n\nFinal line triggers the completion event once.",
	],
};

// ─── Thinking Indicator shared data ──────────────────────────────────────────

export const THINKING_PRESETS = {
	default: ["Thinking", "Reasoning", "Synthesizing"],
	alt: ["Reading files", "Checking types", "Drafting reply"],
	single: ["Analyzing"],
};
