import type { Locale } from "$lib/i18n/config.js";
import checklist from "../../../../standards/LINEAR_ALIGNMENT.md?raw";

// The Chinese checklist owns both the classification and the scope. Supply an English
// reading of each row and, where helpful, the name of the Linear screen in its own UI.
const descriptions: Record<string, [english: string, scene?: string]> = {
	accordion: ["Dividers, trigger typography, inset focus and expand/collapse motion."],
	alert: [
		"Offline/Reconnect and Triage notices. Persistent errors use Valar's semantic red.",
		"Offline / Settings → Triage",
	],
	"alert-dialog": [
		"Discarding a draft and confirming deletion. Retry and failure use a local demo.",
		"Issue → Discard draft / Delete",
	],
	"aspect-ratio": ["Ratio containers, rounded edges and clipping."],
	attachment: ["Attachment chips in the Agent conversation and composer, media icons and removal."],
	autocomplete: ["Free-text input with filtered suggestions, keyboard navigation, IME-safe Enter, and inset focus."],
	avatar: [
		"Members and issue subscribers: sizes and initials. Wrapping and overflow counts are Valar additions.",
		"Settings → Members / Issue → Subscribers",
	],
	badge: [
		"Applied issue labels; general badge shapes and border tokens belong to Valar.",
		"My issues → Labels",
	],
	breadcrumb: [
		"Issue navigation, nested parents, current location and long titles.",
		"Issue → Parent issue",
	],
	bubble: ["Agent message surfaces and the line height and type size of conversation text."],
	button: [
		"Create team, Export CSV, Customize sidebar and disabled Set team. Valar adds inset focus and loading protection.",
		"Settings → Teams / Customize sidebar",
	],
	"button-group": [
		"Issue toolbar split actions and the compact Agent send controls.",
		"Issue → Copy as prompt / Agent",
	],
	calendar: [
		"Project scheduling: six rows, today, selection and month navigation. Month/year dropdowns are a Valar option.",
		"Projects → Target date",
	],
	card: [
		"Grouped preference rows, dividers and light/dark surfaces. Valar wraps narrow actions.",
		"Settings → Preferences",
	],
	carousel: ["Card slides, circular previous/next controls and tabular numbers."],
	chart: ["Series colors and tooltip surfaces, outlines and shadows."],
	checkbox: [
		"Issue labels: unchecked and selected rows and bulk count. Valar also covers mixed, invalid and disabled states.",
		"Settings → Issue labels",
	],
	"code-block": ["Code and stack surfaces, borders and corners in light and dark themes."],
	collapsible: [
		"Expanding and collapsing project properties, with short-screen and reduced-motion behavior.",
		"Projects → Properties",
	],
	"color-picker": ["Trigger size, swatches, hexadecimal input and inset selection."],
	combobox: [
		"Issue assignee and label selection. Async results, errors and retries are local examples.",
		"Issue → Assign / Add labels",
	],
	command: [
		"Global command search and compact issue filters; keyboard selection, scrolling and focus return.",
		"Cmd+K / My issues → Add filter",
	],
	"context-menu": [
		"Issue row actions, Status and Copy submenus and confirmation; keyboard and touch entry points.",
		"My issues → Status / Copy",
	],
	"contribution-graph": ["Weekly UTC activity grid, five-step intensity scale, keyboard grid navigation, and localized legend."],
	"data-table": ["Toolbar, table card, sort controls and numeric footer."],
	"date-picker": [
		"Project target dates and milestones: precision, calendar and clearing. Valar validates ranges locally.",
		"New project → Target date / Milestones",
	],
	dialog: [
		"Issue and project editors: scrolling, footer actions and cancellation. The sample submits locally.",
		"New issue / New project",
	],
	"donut-chart": ["Series colors, card legend and numeric counts."],
	drawer: ["Workspace surfaces, grab handle and directional gestures."],
	"dropdown-menu": [
		"Workspace switching, issue actions, submenus and selected choices; Valar supports bounded menus on narrow screens.",
		"Workspace menu / Issue actions",
	],
	empty: [
		"Unassigned and filtered issue lists; Valar supplies the illustration and local creation flow.",
		"My issues → Assigned",
	],
	field: [
		"Theme and team settings rows. Responsive grouping and inline validation follow Valar rules.",
		"Preferences → Interface theme / Team settings",
	],
	"file-tree": ["Filterable multi-level tree, single/multi selection, keyboard navigation, and 0.5 px workspace framing."],
	gauge: ["Arc meter, over-limit color and numeric readout."],
	"hover-card": [
		"Issue author profile, pointer travel, edge placement and a keyboard/touch profile entry.",
		"Issue → Activity",
	],
	input: [
		"Profile and team identifier fields, focus and input feedback. Read-only, disabled and error states follow Valar rules.",
		"Settings → Profile / New team",
	],
	"input-group": [
		"Settings search, team name and Agent composer; clearing, icons and multiline input.",
		"Settings → Search / Icon & Name / Agent",
	],
	"input-otp": ["Code cells, light/dark input surfaces and inset active outline."],
	item: [
		"Issue rows: height, title truncation and trailing metadata; general outlined action rows use Valar rules.",
		"My issues",
	],
	kbd: [
		"Keyboard shortcuts in Help, menus and tooltips in light and dark themes.",
		"Help → Keyboard Shortcuts",
	],
	label: [
		"Preference row labels and control association. Required and disabled labels follow Valar rules.",
		"Preferences → Interface theme",
	],
	marker: ["Step numbers, compact density and contrast in both themes."],
	menubar: ["Menu surfaces, compact triggers and arrow-key navigation."],
	message: ["Agent message alignment, footer actions and text spacing."],
	"message-scroller": ["Agent scroll-to-bottom control and scroll positioning."],
	"native-select": ["Trigger heights, thin border and inset focus."],
	"navigation-menu": ["Overlay surfaces, link density and inset focus."],
	"number-display": ["Tabular integer readout, optional rolling digits, reduced-motion handling, and localized grouping."],
	"number-field": ["Input height, step buttons, numeric text and inset focus."],
	"page-layout": ["Wide and narrow page shells, headers, toolbars and settings rows."],
	pagination: ["Button sizing, numeric page labels and previous/next controls."],
	popover: [
		"Project display options: nested choices, scrolling, Escape order and focus return.",
		"Projects → Timeline → Display options",
	],
	progress: [
		"Project completion readout from 0% to 100%. The bar and indeterminate mode are Valar extensions.",
		"Projects → Completion",
	],
	questionnaire: ["Multistep questions, confirmation cards and action areas."],
	"radio-group": ["Radio size, accent fill, errors and inset focus."],
	"range-calendar": ["Range endpoints and hover contrast, numeric days and inset focus."],
	rating: ["Integer star rating, hover preview, toggle clear, keyboard support, and read-only/disabled states."],
	resizable: ["Inbox pane separator, thin divider and resizing.", "Inbox → Split view"],
	"ruler-slider": ["Labels, tabular readouts, scale marks and inset focus."],
	"scroll-area": [
		"Preference sidebar scrolling and thin thumbs. Two-axis scrolling and scroll chaining are Valar options.",
		"Settings → Preferences sidebar",
	],
	select: [
		"Preference choices: hovered versus selected rows and keyboard dismissal. Grouped and multiple selection follow Valar rules.",
		"Preferences → Interface theme",
	],
	separator: [
		"Light and dark dividers between preference rows; Valar adds vertical and decorative examples.",
		"Settings → Preferences",
	],
	sheet: [
		"Timeline project details and independent scrolling. The four modal directions are library variants.",
		"Projects → Timeline → Project details",
	],
	sidebar: [
		"Workspace links, selected rows and collapsible groups. Desktop icon mode and mobile drawers are Valar additions.",
		"Workspace sidebar",
	],
	skeleton: ["Neutral loading surfaces in both themes."],
	slider: ["Track and thumb dimensions, keyboard adjustment and inset focus."],
	"slider-field": ["Label and unit size plus synchronized numeric input."],
	sonner: [
		"Copy issue ID toast, placement and close action. Valar adapts spacing on narrow screens.",
		"Issue → Copy ID",
	],
	sparkline: ["Compact trend lines, card titles and numeric changes."],
	spinner: ["Compact status display, fine border and reduced motion."],
	stepper: ["Step spacing, card borders, numbered circles and inset focus."],
	switch: [
		"Preferences and Create more switches: track, thumb and timing. Valar keeps focus inside the boundary.",
		"Preferences / New issue → Create more",
	],
	table: [
		"Issue labels: sortable header and selected rows. Empty results and narrow scrolling are library adaptations.",
		"Settings → Issue labels",
	],
	tabs: [
		"Health/Leads timeline tabs and keyboard activation. Vertical and line variants belong to Valar.",
		"Projects → Timeline → Health / Leads",
	],
	"tags-input": ["Input height, compact tags and inset focus and selection."],
	textarea: [
		"Team description height, focus and character limit. The general textarea grows with its content.",
		"Team settings → General → Description",
	],
	"texture-fill": ["Track size, heading, numeric percentage and thin border."],
	"tick-meter": ["Tick ring, over-limit red and a numeric percentage readout."],
	toggle: ["Default and compact button heights, selected surface and fine border."],
	"toggle-group": [
		"Issue editor bold and italic controls, simultaneous selection and compact groups.",
		"Issue editor → Bold / Italic",
	],
	tooltip: [
		"Toolbar and footer tooltips: surface, placement and shortcuts. Long text and four directions have library examples.",
		"Workspace toolbar / footer",
	],
	trace: ["Agent reasoning steps, command/file trees, expansion and status icons."],
	typography: ["Heading scale, body text, line height and table borders."],
	"waffle-chart": ["Grid proportions, series colors, card outline and numeric legend."],
	"wheel-picker": ["Scrollable option wheel, settle-to-commit selection, disabled item skipping, and neutral highlight band."],
};

const labels: Record<string, [string, string]> = {
	已验收: [
		"有 Linear 实页参照；并非每个变体都在 Linear 中出现。",
		"Compared with a Linear screen; not every variant appears in Linear.",
	],
	场景部分实测: [
		"仅对照 Linear Agent 中的用法，其他场景未单独核验。",
		"Checked in Linear Agent only; other uses were not independently verified.",
	],
	"按 Valar 设计验收，未记录独立 Linear 原型": [
		"按 Valar 规范验收；未记录独立的 Linear 原型。",
		"Reviewed against Valar's design rules; no standalone Linear reference is recorded.",
	],
	"已验收（同源拓展）": [
		"Valar 扩展：沿用相同设计规则，不表示 Linear 有同款组件。",
		"Valar extension: follows the same design rules, without claiming a matching Linear control.",
	],
};

const inventory = checklist.split("## 基础组件整体验收状态")[1].split("\n## ")[0];
const records = new Map(
	[...inventory.matchAll(/^\| ([\w ]+) \| (.+?) \| (.+?) \|$/gm)].map(([, name, scope, status]) => [
		name.toLowerCase().replaceAll(" ", "-"),
		{ scope, status },
	])
);

export function componentReview(slug: string, locale: Locale) {
	const record = records.get(slug);
	if (!record) return null;
	const [english, scene] = descriptions[slug];
	const zh = locale === "zh";
	const lines = [labels[record.status][zh ? 0 : 1]];
	if (scene) lines.push(`**${zh ? "参照界面" : "Reference screen"}** · ${scene}`);
	lines.push(`**${zh ? "已核验范围" : "Reviewed scope"}** · ${zh ? record.scope : english}`);
	return {
		id: "linear-review",
		title: zh ? "与 Linear 的对照" : "Linear comparison",
		body: lines.join("\n\n"),
	};
}
