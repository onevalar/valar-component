import { tick } from "svelte";
import { z } from "zod";
import { FRAME_TOKENS, type frameTokensSchema } from "./tuner-frame.js";

/** One authenticated parent window per preview. Only forward declarative, validated fields. */
export function previewReceiver<
	T extends { revision: number; dark: boolean; tokens: z.infer<typeof frameTokensSchema> },
>(
	type: string,
	schema: z.ZodType<T>,
	apply: (next: T) => void,
	allowClose: () => boolean = () => true
) {
	let last = 0;
	const connect = z.object({ type: z.literal(type), action: z.literal("connect") }).strict();
	function notify(action: string, revision?: number) {
		window.parent.postMessage({ type, action, ...(revision ? { revision } : {}) }, location.origin);
	}
	return () => {
		const root = document.documentElement;
		function receive(event: MessageEvent) {
			if (
				window === window.parent ||
				event.source !== window.parent ||
				event.origin !== location.origin
			)
				return;
			if (connect.safeParse(event.data).success) {
				notify("ready");
				return;
			}
			const result = schema.safeParse(event.data);
			if (!result.success || result.data.revision <= last) return;
			const update = result.data;
			root.classList.toggle("dark", update.dark);
			root.style.colorScheme = update.dark ? "dark" : "light";
			for (const name of FRAME_TOKENS) {
				const token = update.tokens[name];
				if (token) root.style.setProperty(name, token);
				else root.style.removeProperty(name);
			}
			last = update.revision;
			apply(update);
			tick().then(() => {
				if (last === update.revision) notify("applied", update.revision);
			});
		}
		function escape(event: KeyboardEvent) {
			if (event.key === "Escape" && allowClose() && !event.defaultPrevented) {
				event.preventDefault();
				notify("request-close");
			}
		}
		window.addEventListener("message", receive);
		window.addEventListener("keydown", escape, true);
		notify("ready");
		return () => {
			window.removeEventListener("message", receive);
			window.removeEventListener("keydown", escape, true);
			for (const name of FRAME_TOKENS) root.style.removeProperty(name);
			root.style.removeProperty("color-scheme");
		};
	};
}
