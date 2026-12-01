import { base } from "$app/paths";
import type { Locale } from "$lib/i18n/config.js";

export type SearchResult = {
	title: string;
	pageTitle: string;
	href: string;
	kind: "component" | "section" | "example" | "page";
	content: string;
};

const shards = new Map<Locale, Promise<SearchResult[]>>();

export function loadContentIndex(locale: Locale): Promise<SearchResult[]> {
	const cached = shards.get(locale);
	if (cached) return cached;
	const pending = fetch(`${base}/api/search/${locale}.json`)
		.then((response) => {
			if (!response.ok) throw new Error("Unable to load documentation search");
			return response.json() as Promise<SearchResult[]>;
		})
		.catch((error) => {
			shards.delete(locale);
			throw error;
		});
	shards.set(locale, pending);
	return pending;
}

export function searchContentIndex(data: SearchResult[], query: string, excluded: Set<string>) {
	const needle = query.trim().toLowerCase();
	if (!needle) return [];
	const words = needle.split(/\s+/);
	return data
		.flatMap((item) => {
			if (excluded.has(item.href)) return [];
			const title = item.title.toLowerCase();
			let score = 0;
			if (title === needle) score = item.kind === "component" ? 5 : 4;
			else if (title.includes(needle)) score = 3;
			else if (words.every((word) => title.includes(word))) score = 2;
			else {
				const text = `${title} ${item.content}`.toLowerCase();
				if (words.every((word) => text.includes(word))) score = 1;
			}
			return score ? [{ item, score }] : [];
		})
		.sort((a, b) => b.score - a.score)
		.slice(0, 10)
		.map(({ item }) => item);
}
