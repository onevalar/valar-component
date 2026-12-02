<script lang="ts">
	import { Chat } from "@ai-sdk/svelte";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { createChat, getMessageText } from "$lib/ai-sdk.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const script = createChat()
		.user(previewCopy("Hello there!", "你好！"))
		.sleep(2000)
		.assistant(previewCopy("Hey, how's it going?", "你好，最近怎么样？"))
		.user(
			previewCopy(
				`I'm prototyping an AI chat surface for our product docs.

Can you sketch a sensible component breakdown and call out anything I'd regret baking into v1?`,
				`我正在为产品文档设计 AI 对话界面的原型。

你能建议怎么拆分组件，以及第一版有哪些设计不宜过早定死吗？`
			)
		)
		.sleep(2000)
		.assistant(
			previewCopy(
				`## Recommended layout

Treat the chat as three layers so scrolling and the composer never fight each other:

| Layer | Responsibility |
| --- | --- |
| **Shell** | Card or page frame, title, status indicator |
| **Transcript** | \`overflow-y-auto\` message list |
| **Composer** | Input group, send, stop |

### Message rendering

- **User messages**: right-aligned, muted background, \`max-w-[80%]\`.
- **Assistant messages**: full width within the column; use \`whitespace-pre-wrap\` for text.

### Suggested component split

\`\`\`svelte
<ChatCard>
  <ChatHeader status={status} />
  <ChatTranscript messages={messages} />
  <ChatComposer onSubmit={sendMessage} onStop={stop} />
</ChatCard>
\`\`\`

### v1 pitfalls to avoid

1. **Inlining transport logic in the UI** — keep scripted/demo transport beside your example, not inside shared components.
2. **Fixed transcript height without \`overflow-hidden\`** — parent must clip, child must scroll, or the composer jumps.
3. **Not giving the scroller a ref or auto-scroll flag** — long replies should stay pinned to the bottom unless the user scrolls up.

### Practical next step

Start with plain \`whitespace-pre-wrap\` text to validate spacing and scroll behavior. Once the transcript feels right, you can swap assistant text rendering to a richer renderer if you need it.

Want me to walk through auto-scroll vs. manual scroll-to-bottom next?`,
				`## 推荐布局

把对话分成三层，避免滚动区域和输入区互相挤占：

| 层级 | 职责 |
| --- | --- |
| **外框** | 卡片或页面容器、标题和状态指示 |
| **对话记录** | 使用 \`overflow-y-auto\` 的消息列表 |
| **输入区** | 输入框、发送和停止按钮 |

### 消息渲染

- **用户消息**：右对齐，弱化背景，宽度限制为 \`max-w-[80%]\`。
- **助手消息**：占满当前列，用 \`whitespace-pre-wrap\` 保留文本换行。

### 建议的组件拆分

\`\`\`svelte
<ChatCard>
  <ChatHeader status={status} />
  <ChatTranscript messages={messages} />
  <ChatComposer onSubmit={sendMessage} onStop={stop} />
</ChatCard>
\`\`\`

### 第一版常见问题

1. **把传输逻辑写进界面**：演示传输逻辑应放在示例旁边，而不是共享组件里。
2. **固定对话高度却不设置 \`overflow-hidden\`**：父容器应裁切内容，子容器负责滚动，否则输入区会跳动。
3. **没有传入滚动区域引用或自动滚动标记**：长回复应贴住底部，直到用户主动向上滚动。

### 下一步

先用带 \`whitespace-pre-wrap\` 的纯文本验证间距和滚动行为。布局合适后，再按需为助手回复换用富文本渲染。

接下来要不要看看自动滚动和手动回到底部的区别？`
			)
		)
		.user(
			previewCopy(
				"What about message spacing when one reply is short and the next is really long?",
				"如果一条回复很短，下一条又很长，消息间距该怎么设？"
			)
		)
		.sleep(2000)
		.assistant(
			previewCopy(
				`Good question. The scroll container should own vertical rhythm, not individual bubbles.

Use a consistent \`gap\` on the message list (something like \`gap-4\` or \`gap-6\`) so short and long messages sit on the same grid. For assistant replies that span many paragraphs, keep everything in one bubble rather than splitting on every line break — otherwise the transcript feels choppy when you're skimming.

When a long reply streams in, pin the viewport to the bottom with \`MessageScroller autoScroll\` until the user scrolls up. If they've scrolled away, show a scroll-to-bottom affordance instead of yanking them back mid-read.

That's usually enough for v1. Fancy diff animations or per-paragraph fade-ins can wait until you've validated that the base scroll + composer layout holds up on real devices.`,
				`问得好。垂直间距应由滚动容器统一控制，而不是逐条设置气泡。

为消息列表设置一致的 \`gap\`（如 \`gap-4\` 或 \`gap-6\`），让长短消息遵循相同的网格。如果助手回复包含多个段落，尽量放在同一个气泡中，而不要遇到换行就拆分，否则浏览记录时会觉得不连贯。

长回复流式输出时，用 \`MessageScroller autoScroll\` 将视口保持在底部，直到用户向上滚动。此时应显示「回到底部」按钮，不要强行打断阅读。

第一版这样就够了。先在真机上验证滚动和输入布局，再考虑变化动画或逐段淡入。`
			)
		)
		.user(previewCopy("Thanks, that helps.", "谢谢，很有帮助。"))
		.sleep(1000)
		.assistant(
			previewCopy(
				"Happy to help — send another message when you're ready to keep stepping through the chat.",
				"不客气。想继续体验对话时，再发一条消息就好。"
			)
		);

	const initialMessages = script.get(0);
	const transport = script.transport({
		delayMs: 10,
	});
	const chat = new Chat({ messages: initialMessages, transport });
	const nextMessage = $derived(script.next(chat.messages));
	const isBusy = $derived(chat.status === "submitted" || chat.status === "streaming");

	function handleFormSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!nextMessage || isBusy) {
			return;
		}
		void chat.sendMessage(nextMessage);
	}
</script>

<Example title="Chat" containerClass="self-start">
	<Card.Root class="h-140">
		<Card.Header>
			<Card.Title>{previewCopy("How can I help you today?", "今天有什么可以帮你的？")}</Card.Title>
			<Card.Description
				>{previewCopy("Status:", "状态：")}
				{previewCopy(
					chat.status,
					{ ready: "就绪", submitted: "已提交", streaming: "正在回复", error: "出错" }[chat.status]
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content class="min-h-0 flex-1 overflow-hidden p-0">
			<MessageScroller.Provider>
				<MessageScroller.Root>
					<MessageScroller.Viewport aria-label={previewCopy("Messages", "消息")}>
						<MessageScroller.Content class="p-(--card-spacing)">
							{#each chat.messages as message (message.id)}
								<MessageScroller.Item messageId={message.id} scrollAnchor={message.role === "user"}>
									<Message.Root align={message.role === "user" ? "end" : "start"}>
										<Message.Content>
											{#each message.parts as part, index (index)}
												{#if part.type === "text"}
													<Bubble.Root variant={message.role === "user" ? "default" : "muted"}>
														<Bubble.Content class="whitespace-pre-wrap">
															{part.text}
														</Bubble.Content>
													</Bubble.Root>
												{/if}
											{/each}
										</Message.Content>
									</Message.Root>
								</MessageScroller.Item>
							{/each}
							{#if chat.status === "submitted"}
								<MessageScroller.Item scrollAnchor={false}>
									<Marker.Root role="status">
										<Marker.Icon>
											<Spinner />
										</Marker.Icon>
										<Marker.Content>{previewCopy("Thinking...", "思考中…")}</Marker.Content>
									</Marker.Root>
								</MessageScroller.Item>
							{/if}
						</MessageScroller.Content>
					</MessageScroller.Viewport>
					<MessageScroller.Button label={previewCopy("Scroll to bottom", "滚动到底部")} />
				</MessageScroller.Root>
			</MessageScroller.Provider>
		</Card.Content>
		<Card.Footer>
			<form onsubmit={handleFormSubmit} class="w-full" id="chat-form">
				<InputGroup.Root>
					<InputGroup.Textarea
						placeholder={previewCopy("Ask me anything...", "有什么想问的？")}
						class="h-10 min-h-10 overflow-y-auto"
						value={isBusy ? "" : nextMessage ? getMessageText(nextMessage) : ""}
						readonly
					/>
					<InputGroup.Addon align="block-end" class="p-2">
						<InputGroup.Button
							aria-label={previewCopy("Send", "发送")}
							variant="default"
							size="icon-sm"
							type="submit"
							disabled={!nextMessage || isBusy}
							class="ml-auto data-[hidden=true]:hidden"
							data-hidden={isBusy}
						>
							<IconPlaceholder
								lucide="ArrowUpIcon"
								tabler="IconArrowUp"
								hugeicons="ArrowUp02Icon"
								phosphor="ArrowUpIcon"
								remixicon="RiArrowUpLine"
							/>
							<span class="sr-only">{previewCopy("Send", "发送")}</span>
						</InputGroup.Button>
						<InputGroup.Button
							aria-label={previewCopy("Stop", "停止")}
							size="icon-sm"
							type="button"
							data-hidden={!isBusy}
							class="ml-auto data-[hidden=true]:hidden"
							onclick={() => chat.stop()}
						>
							<IconPlaceholder
								lucide="StopCircleIcon"
								tabler="IconPlayerStop"
								hugeicons="StopCircleIcon"
								phosphor="StopCircleIcon"
								remixicon="RiStopCircleLine"
							/>
							<span class="sr-only">{previewCopy("Stop", "停止")}</span>
						</InputGroup.Button>
					</InputGroup.Addon>
				</InputGroup.Root>
			</form>
		</Card.Footer>
	</Card.Root>
</Example>
