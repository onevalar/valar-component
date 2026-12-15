import { describe, expect, it } from "vitest";
import { createChat } from "../src/lib/ai-sdk.js";

describe("createChat CJK streaming", () => {
	it("splits Chinese replies into progressive chunks and preserves subsequent sleep pauses", async () => {
		const script = createChat()
			.user("如何用 pnpm 创建 Astro 项目？")
			.assistant(({ writer }) => {
				writer.text("运行 pnpm create astro@latest，然后按提示操作，即可创建项目并安装依赖。");
				writer.sleep(120);
				writer.sourceUrl({
					url: "https://docs.astro.build/en/install-and-setup/",
					title: "Install Astro",
				});
				writer.sleep(120);
				writer.sourceUrl({
					url: "https://pnpm.io/cli/create",
					title: "pnpm create",
				});
			});
		const [question] = script.get(1);
		const transport = script.transport({ delayMs: 5 });
		const stream = await transport.sendMessages({
			trigger: "submit-message",
			chatId: "test-chat",
			messageId: undefined,
			messages: [question],
			abortSignal: undefined,
		});

		const deltas: string[] = [];
		const sourceTimes: number[] = [];
		let lastTextTime = 0;
		const reader = stream.getReader();
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			if (value.type === "text-delta") {
				deltas.push(value.delta);
				lastTextTime = performance.now();
			} else if (value.type === "source-url") {
				sourceTimes.push(performance.now());
			}
		}

		expect(deltas.length).toBeGreaterThanOrEqual(10);
		expect(deltas.join("")).toBe(
			"运行 pnpm create astro@latest，然后按提示操作，即可创建项目并安装依赖。"
		);
		expect(sourceTimes).toHaveLength(2);
		expect(sourceTimes[0] - lastTextTime).toBeGreaterThanOrEqual(80);
		expect(sourceTimes[1] - sourceTimes[0]).toBeGreaterThanOrEqual(80);
	});
});
