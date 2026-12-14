const params = new URLSearchParams(location.search);
export const demo = params.get("demo") || "toolbar";
export const group = params.get("group");
if (group) document.documentElement.dataset.group = group;
export const reference = params.has("reference");
export const disabled = params.get("case") === "disabled";
export const empty = params.get("case") === "empty";
export const seed = Number(params.get("value") ?? 999);
export const text = empty
	? ""
	: "Select a few words to format.\n选中这段文字，试试加粗、斜体或下划线。";
export const options = empty
	? []
	: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"].map(
			(value, i, hours) => ({
				value,
				label: value,
				disabled: i === 4 || (params.get("case") === "bounds" && (i === 0 || i >= hours.length - 2)),
			})
		);
export const initial = params.get("case") === "edge" ? 0 : 3;
export const pad = params.get("case") === "pad" ? 4 : undefined;
export const locale = pad ? undefined : "en-US";
const html = document.documentElement;
if (!reference) html.dataset.demo = demo;
html.classList.toggle("dark", params.has("dark"));
html.classList.toggle("reduce", params.has("reduce"));
html.dir = params.has("rtl") ? "rtl" : "ltr";
let sequence = 0;
const names: Record<string, string> = {
	bold: "加粗",
	italic: "斜体",
	underline: "下划线",
	change: "选中",
	commit: "确认",
	value: "数值",
	complete: "更新完成",
};
export function log(event: string, ...args: unknown[]) {
	const list = document.querySelector("body > ol")!;
	const entry = document.createElement("li");
	const details = document.createElement("details");
	const summary = document.createElement("summary");
	const action = event === "command" ? String(args[0]) : event;
	const value = event === "command" ? "" : args[0];
	const label = typeof value === "boolean" ? (value ? "开启" : "关闭") : value;
	summary.textContent = `${++sequence} · ${names[action] ?? action} ${label ?? ""}`;
	details.append(summary, `${event} ${JSON.stringify(args)}`);
	entry.append(details);
	list.prepend(entry);
}
export function ready() {
	html.dataset.ready = "true";
}
export function external(set: (n: number) => void) {
	const update = (e: Event) => set((e as CustomEvent<number>).detail);
	window.addEventListener("value", update);
	return () => window.removeEventListener("value", update);
}
export const toolbarProps = { disabled, text, onCommand: log.bind(null, "command") };
export const wheelProps = {
	disabled,
	options,
	initial,
	onChange: log.bind(null, "change"),
	onValueCommit: log.bind(null, "commit"),
};
export const digitsProps = { pad, locale, onComplete: log.bind(null, "complete") };
export function rulerProps(value: number) {
	return {
		label: "数值",
		min: value - 100,
		max: value + 100,
		format: (n: number) =>
			n.toLocaleString(locale, { minimumIntegerDigits: pad, useGrouping: !pad }),
		onValueCommit: log.bind(null, "commit"),
	};
}
