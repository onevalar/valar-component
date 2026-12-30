import { parseStyleCss } from "@valar/svelte-parity/inject-style-classes";

// The write endpoint persists only the delta. Reading that delta also avoids guessing a
// token from two identical computed colors and avoids decoding the bundled utility order.
const sources = import.meta.glob<string>("/src/lib/registry/styles/valar/style-*.css", {
	query: "?raw",
	import: "default",
});
export async function readDesignSource(style: string) {
	const load = sources[`/src/lib/registry/styles/valar/${style}.css`];
	return load ? parseStyleCss(await load()) : {};
}
