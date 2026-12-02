<script lang="ts">
	import { Chat } from "@ai-sdk/svelte";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import { createChat } from "$lib/ai-sdk.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import type { UIMessage } from "ai";

	const REASONING = previewCopy(
		`The user wants to know why the checkout deploy is slow, so I should start from the build log instead of guessing.

The install and compile steps finish in under a minute. Image optimization takes almost four, and it runs on every deploy because the cache key includes the commit hash.

Keying the cache on the lockfile and the image directory should let most deploys skip that step entirely.`,
		`用户想知道为什么结账服务部署这么慢。先检查构建日志，不凭感觉猜测。

安装和编译不到一分钟就完成了，图片优化却要近四分钟。缓存键包含提交哈希，导致每次部署都要重新优化。

改用锁文件和图片目录生成缓存键，大多数部署就能跳过这一步。`
	);

	const script = createChat()
		.user(previewCopy("Why is the checkout deploy so slow?", "为什么结账流程的部署这么慢？"))
		.assistant(({ writer }) => {
			writer.reasoning(REASONING, { delayMs: 60 });
			writer.sleep(400);
			writer.text(
				previewCopy(
					"Image optimization is the bottleneck. It reruns on every deploy because the cache key includes the commit hash. Key it on the lockfile and the image directory instead.",
					"瓶颈在于图片优化。缓存键包含提交哈希，因此每次部署都会重新优化。建议改用锁文件和图片目录生成缓存键。"
				)
			);
		});

	const initialMessages = script.get(0);
	const transport = script.transport({
		delayMs: 20,
	});

	const chat = new Chat({ messages: initialMessages, transport });
	const nextMessage = $derived(script.next(chat.messages));
	const busy = $derived(chat.status === "submitted" || chat.status === "streaming");

	// The reader's choice for each thinking row. Until they click, it follows `running`.
	let thinkingOpen = $state<Record<string, boolean>>({});

	function groupParts(parts: UIMessage["parts"]) {
		const runs: { trace: boolean; parts: UIMessage["parts"] }[] = [];

		for (const part of parts) {
			const trace = part.type === "reasoning";

			if (!trace && part.type !== "text") {
				continue;
			}

			const last = runs.at(-1);

			if (last?.trace === trace) {
				last.parts.push(part);
			} else {
				runs.push({ trace, parts: [part] });
			}
		}

		return runs;
	}

	function handleClick() {
		if (nextMessage) {
			void chat.sendMessage(nextMessage);
			return;
		}

		thinkingOpen = {};
		chat.messages = initialMessages;
	}
</script>

{#snippet thinkingTrace(id: string, text: string, running: boolean)}
	<Trace.Collapsible
		open={thinkingOpen[id] ?? (running && text.length > 0)}
		onOpenChange={(open) => (thinkingOpen[id] = open)}
	>
		<Trace.CollapsibleTrigger>
			<Trace.Line status={running ? "running" : undefined}>
				<Trace.Title
					>{running
						? previewCopy("Thinking", "正在思考")
						: previewCopy("Thought", "思考完毕")}</Trace.Title
				>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent class="whitespace-pre-wrap">
			{text}
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
{/snippet}

<Example title="Reasoning">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line>
					<Trace.Title>{previewCopy("Thought for 12 seconds", "已思考 12 秒")}</Trace.Title>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent class="whitespace-pre-wrap">
				{REASONING}
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
		<div class="flex min-h-80 flex-col gap-4 border-t pt-8">
			{#each chat.messages as message (message.id)}
				{@const live = chat.status === "streaming" && message === chat.messages.at(-1)}
				{#each groupParts(message.parts) as run, runIndex (runIndex)}
					{#if run.trace}
						<Trace.Root>
							{#each run.parts as part, index (index)}
								{#if part.type === "reasoning"}
									{@render thinkingTrace(
										`${message.id}-${runIndex}-${index}`,
										part.text,
										live && part.state === "streaming"
									)}
								{/if}
							{/each}
						</Trace.Root>
					{:else}
						{#each run.parts as part, index (`${runIndex}-${index}`)}
							{#if part.type === "text"}
								<p
									class={message.role === "user"
										? "text-sm font-medium"
										: "text-sm leading-relaxed"}
								>
									{part.text}
								</p>
							{/if}
						{/each}
					{/if}
				{/each}
			{/each}
			<Button
				variant="outline"
				size="sm"
				class="mt-auto self-start"
				disabled={busy}
				onclick={handleClick}
			>
				{nextMessage ? previewCopy("Send message", "发送消息") : previewCopy("Reset", "重置")}
			</Button>
		</div>
	</div>
</Example>
