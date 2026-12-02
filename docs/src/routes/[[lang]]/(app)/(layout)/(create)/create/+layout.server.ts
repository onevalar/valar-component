import { components } from "$content/index.js";

// Only send the small title lookup to the editor, not the full docs metadata.
const chineseTitles: Record<string, string> = {
	...Object.fromEntries(
		components.filter((doc) => doc.locale === "zh").map((doc) => [doc.slug, doc.title])
	),
	preview: "预览",
	"preview-02": "预览 02",
	demo: "演示",
	"sidebar-icon": "侧边栏（图标）",
	"sidebar-inset": "侧边栏（内嵌）",
	"sidebar-floating": "侧边栏（悬浮）",
};

export function load({ params }) {
	return { createTitles: params.lang === "zh" ? chineseTitles : ({} as Record<string, string>) };
}
