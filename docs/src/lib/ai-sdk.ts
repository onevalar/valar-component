// Scripted chats for the AI Elements examples. `createChat` builds a transcript
// and a transport that replays it, for `Chat` from `@ai-sdk/svelte`.
import {
	createChat as createBaseChat,
	type AiSdkChat,
	type CreateChatOptions,
} from "@shadcn/helpers/ai-sdk";
import type { ChatTransport, UIMessage, UIMessageChunk } from "ai";

export type { AiSdkChat, CreateChatOptions };

const CJK_RE = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]/;
const STREAM_TOKEN_RE =
	/[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]{1,2}[，。、！？；：”’》）】]?|[^\s\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af，。、！？；：”’》）】]+\s*|\s+|./g;

function waitMs(ms: number, signal?: AbortSignal): Promise<void> {
	if (ms <= 0 || signal?.aborted) return Promise.resolve();
	return new Promise((resolve) => {
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		function onAbort() {
			clearTimeout(timer);
			resolve();
		}
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}

function splitCjkDelta(delta: string): string[] {
	if (!CJK_RE.test(delta)) return [delta];
	return delta.match(STREAM_TOKEN_RE) ?? [delta];
}

function withCjkStreaming<T extends UIMessage>(
	transport: ChatTransport<T>,
	delayMs: number
): ChatTransport<T> {
	if (delayMs <= 0) return transport;
	return {
		...transport,
		async sendMessages(options) {
			const source = await transport.sendMessages(options);
			const reader = source.getReader();
			let cancelled = false;

			// Buffer upstream chunks with their original inter-chunk arrival gaps so
			// `writer.sleep(...)` pauses after CJK text are preserved instead of being
			// consumed concurrently while CJK tokens finish streaming.
			type Queued = { chunk: UIMessageChunk; upstreamGapMs: number };
			const queue: Queued[] = [];
			let upstreamDone = false;
			let upstreamError: unknown = null;
			let wake: (() => void) | null = null;
			const notify = () => {
				const fn = wake;
				wake = null;
				fn?.();
			};

			const drain = (async () => {
				let lastArrivedAt: number | null = null;
				try {
					while (!cancelled) {
						const { done, value } = await reader.read();
						if (done) break;
						const now = performance.now();
						const upstreamGapMs = lastArrivedAt === null ? 0 : Math.max(0, now - lastArrivedAt);
						lastArrivedAt = now;
						queue.push({ chunk: value, upstreamGapMs });
						notify();
					}
				} catch (error) {
					upstreamError = error;
				} finally {
					upstreamDone = true;
					reader.releaseLock();
					notify();
				}
			})();
			void drain;

			return new ReadableStream<UIMessageChunk>({
				async start(controller) {
					const onAbort = () => notify();
					options.abortSignal?.addEventListener("abort", onAbort, { once: true });
					try {
						while (!cancelled && !options.abortSignal?.aborted) {
							const waitStart = performance.now();
							if (queue.length === 0 && !upstreamDone) {
								await new Promise<void>((resolve) => {
									wake = resolve;
								});
							}
							if (cancelled || options.abortSignal?.aborted) break;
							const alreadyWaited = performance.now() - waitStart;
							const next = queue.shift();
							if (!next) {
								if (upstreamError) throw upstreamError;
								break;
							}
							const remainingGap = Math.max(0, next.upstreamGapMs - alreadyWaited);
							if (remainingGap > 8) {
								await waitMs(remainingGap, options.abortSignal);
								if (cancelled || options.abortSignal?.aborted) break;
							}
							const { chunk } = next;
							if (
								(chunk.type === "text-delta" || chunk.type === "reasoning-delta") &&
								CJK_RE.test(chunk.delta)
							) {
								const tokens = splitCjkDelta(chunk.delta);
								for (let i = 0; i < tokens.length; i++) {
									if (cancelled || options.abortSignal?.aborted) break;
									if (i > 0) await waitMs(delayMs, options.abortSignal);
									if (cancelled || options.abortSignal?.aborted) break;
									controller.enqueue({ ...chunk, delta: tokens[i] });
								}
							} else {
								controller.enqueue(chunk);
							}
						}
						if (!cancelled) controller.close();
					} catch (error) {
						if (!cancelled) controller.error(error);
					} finally {
						options.abortSignal?.removeEventListener("abort", onAbort);
					}
				},
				cancel(reason) {
					cancelled = true;
					notify();
					return reader.cancel(reason);
				},
			});
		},
	};
}

export function createChat<UI_MESSAGE extends UIMessage = UIMessage>(
	options?: CreateChatOptions<UI_MESSAGE>
): AiSdkChat<UI_MESSAGE> {
	const chat = createBaseChat<UI_MESSAGE>(options);
	const baseTransport = chat.transport.bind(chat);
	chat.transport = ((transportOptions = {}) => {
		const delay = transportOptions.delayMs ?? 50;
		return withCjkStreaming(baseTransport(transportOptions), delay);
	}) as typeof chat.transport;
	return chat;
}

export function getMessageText(message: Pick<UIMessage, "parts">) {
	return message.parts.reduce((text, part) => (part.type === "text" ? text + part.text : text), "");
}
