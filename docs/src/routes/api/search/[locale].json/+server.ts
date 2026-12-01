import { error, json } from "@sveltejs/kit";
import { isUnpublishedBasicComponentHref } from "$lib/basic-component-visibility.js";
import { isLocale, locales } from "$lib/i18n/config.js";
import type { SearchResult } from "$lib/utils/search.js";
import type { SearchEntry } from "../../../../../scripts/build-search-data.js";
import type { RequestHandler } from "./$types.js";

export const prerender = true;
export const entries = () => locales.map((locale) => ({ locale }));

const modules = import.meta.glob<SearchEntry[]>("../../search.json/search.json", {
	eager: true,
	import: "default",
});
const data = Object.values(modules)[0] ?? [];

export const GET: RequestHandler = ({ params }) => {
	if (!isLocale(params.locale)) error(404);
	const results = new Map<string, SearchResult>();
	for (const entry of data) {
		if (entry.locale !== params.locale || isUnpublishedBasicComponentHref(entry.href)) continue;
		if (entry.type === "text") {
			// A paragraph and its heading navigate to exactly the same destination.
			const heading = results.get(entry.href);
			if (heading) heading.content += ` ${entry.content}`;
			continue;
		}
		const kind =
			entry.type === "heading"
				? entry.example
					? "example"
					: "section"
				: entry.href.includes("/components/")
					? "component"
					: "page";
		results.set(entry.href, {
			href: entry.href,
			title: entry.title,
			pageTitle: entry.pageTitle,
			kind,
			content: entry.type === "page" ? `${entry.description} ${entry.content}`.trim() : "",
		});
	}
	return json([...results.values()]);
};
