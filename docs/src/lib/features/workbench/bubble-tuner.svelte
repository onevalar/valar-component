<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { BUBBLE_SPEC } from "./bubble-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const variants = [
		"default",
		"secondary",
		"muted",
		"tinted",
		"outline",
		"destructive",
		"ghost",
	] as const;
	const createPane = () => ({
		align: "start" as "start" | "end",
		clickable: false,
		likes: 2,
		selected: false,
		feedback: wb(
			"按钮、链接与表情回应均使用原生语义。",
			"Buttons, links, and reactions use native semantics.",
		),
	});
	let panes = $state({ current: createPane(), before: createPane() });
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-8 p-4 md:p-6">
		<div class="flex flex-wrap gap-2">
			<Button
				variant="outline"
				onclick={() => (panes[pane].align = panes[pane].align === "start" ? "end" : "start")}
				>{wb("切换消息左右", "Switch message side")}</Button
			>
			<Button
				variant="outline"
				aria-pressed={panes[pane].clickable}
				onclick={() => (panes[pane].clickable = !panes[pane].clickable)}
				>{panes[pane].clickable
					? wb("改为只读回应", "Make reactions read-only")
					: wb("改为可点击回应", "Make reactions clickable")}</Button
			>
		</div>
		<Message.Group>
			{#each variants as variant, index (variant)}
				<Message.Root align={panes[pane].align}>
					{#if index === variants.length - 1}<Message.Avatar
							><Avatar.Root><Avatar.Fallback>{wb("林", "L")}</Avatar.Fallback></Avatar.Root
							></Message.Avatar
						>{:else}<Message.Avatar />{/if}
					<Message.Content>
						{#if index === 0}<Message.Header
								>{wb("林然 · 连续发送", "Ran Lin · Consecutive messages")}</Message.Header
							>{/if}
						<Bubble.Root {variant} class={index === 0 ? "mb-5" : undefined}>
							{#if variant === "secondary"}
								<Bubble.Content>
									{#snippet child({ props })}<button
											type="button"
											{...props}
											onclick={() => {
												panes[pane].selected = !panes[pane].selected;
												panes[pane].feedback = panes[pane].selected
													? wb("已选择这条快捷回复。", "Quick reply selected.")
													: wb("已取消快捷回复。", "Quick reply deselected.");
											}}
											aria-pressed={panes[pane].selected}
											>{wb(
												"secondary · 点击选择快捷回复",
												"secondary · Select quick reply",
											)}</button
										>{/snippet}
								</Bubble.Content>
							{:else if variant === "outline"}
								<Bubble.Content>
									{#snippet child({ props })}<a {...props} href={`#${id}-${pane}-details`}
											>{wb(
												"outline · 跳到本画布的交接说明",
												"outline · Jump to the handoff notes",
											)}</a
										>{/snippet}
								</Bubble.Content>
							{:else if variant === "ghost"}
								<Bubble.Content>
									<p>
										{wb(
											"ghost · 助手长回复不限制到普通气泡的 80% 宽度，也不增加留白或圆角。请核对中文长段落的换行与链接：",
											"ghost · Long assistant replies are not limited to 80% width and have no added padding or rounding. Check how a long paragraph and link wrap:",
										)}
									</p>
									<a class="underline" href={`#${id}-${pane}-details`}
										>https://example.invalid/设计交接/非常长的路径/不应撑宽画布?revision=20261103</a
									>
									<pre class="max-w-full overflow-x-auto"><code
											>const message = "这是一段保留长行、可横向滚动的代码，不改变气泡宽度与消息行布局。";</code
										></pre>
								</Bubble.Content>
							{:else}
								<Bubble.Content>
									{variant} · {variant === "destructive"
										? wb(
												"发送失败：会话已断开，请重新连接后重试。",
												"Send failed: disconnected. Reconnect and try again.",
											)
										: wb(
												"已经完成设计检查，中文长消息会在边界内换行。请保留每种变体的语义配色，不把状态颜色变成局部参数。",
												"Design review complete. Long messages wrap within the bubble. Each variant keeps its semantic colors; status colors are not local parameters.",
											)}
								</Bubble.Content>
							{/if}
							{#if index === 0}
								{#if panes[pane].clickable}<Bubble.Reactions
										><Button
											variant="secondary"
											size="xs"
											aria-label={workbenchChinese()
												? `赞同此消息，当前 ${panes[pane].likes} 人`
												: `Like this message, ${panes[pane].likes} likes`}
											onclick={() => (panes[pane].likes += 1)}>👍 {panes[pane].likes}</Button
										></Bubble.Reactions
									>{:else}<Bubble.Reactions
										role="img"
										aria-label={workbenchChinese()
											? `${panes[pane].likes} 人赞同，1 人庆祝`
											: `${panes[pane].likes} likes, 1 celebration`}
										>👍 {panes[pane].likes} 🎉 1</Bubble.Reactions
									>{/if}
							{/if}
						</Bubble.Root>
						{#if variant === "ghost"}<Message.Footer
								>{wb("10:25 · 完整助手说明", "10:25 · Full assistant notes")}</Message.Footer
							>{/if}
					</Message.Content>
				</Message.Root>
			{/each}
		</Message.Group>
		<Message.Root align={panes[pane].align === "start" ? "end" : "start"}>
			<Message.Content>
				<Message.Header
					>{wb("你 · 连续气泡与文件", "You · Consecutive bubbles and a file")}</Message.Header
				>
				<Bubble.Group
					><Bubble.Root variant="tinted"
						><Bubble.Content
							>{wb("收到，先看文字。", "Got it. I’ll read the text first.")}</Bubble.Content
						></Bubble.Root
					><Bubble.Root variant="tinted"
						><Bubble.Content
							>{wb(
								"再核对附件，组内间距只影响连续气泡。",
								"Then I’ll check the attachment. Group spacing only affects consecutive bubbles.",
							)}</Bubble.Content
						></Bubble.Root
					></Bubble.Group
				>
				<Attachment.Root
					><Attachment.Content
						><Attachment.Title>{wb("交接说明.pdf", "Handoff-notes.pdf")}</Attachment.Title
						><Attachment.Description
							>{wb("已上传 · 820 KB", "Uploaded · 820 KB")}</Attachment.Description
						></Attachment.Content
					></Attachment.Root
				>
				<Message.Footer>{wb("10:26 · 已送达", "10:26 · Delivered")}</Message.Footer>
			</Message.Content>
		</Message.Root>
		<p id={`${id}-${pane}-details`} class="text-xs text-muted-foreground">
			{wb(
				"交接说明：所有预览状态在本画布内独立保存，不会发送消息。",
				"Handoff notes: each pane keeps its own preview state. No messages are sent.",
			)}
		</p>
		<p role="status" class="text-xs text-muted-foreground">{panes[pane].feedback}</p>
	</div>
{/snippet}

<ComponentTuner spec={BUBBLE_SPEC} {canvas}>{@render children()}</ComponentTuner>
