<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Header and Footer">
	<div class="flex w-full max-w-md flex-col gap-12">
		<Message.Root align="end">
			<Message.Content>
				<Message.Header class="justify-end">{previewCopy("You", "你")}</Message.Header>
				<Bubble.Root>
					<Bubble.Content
						>{previewCopy(
							"Can we keep this style quiet and send the update today?",
							"可以保持这个简洁的风格，今天就发出更新吗？"
						)}</Bubble.Content
					>
				</Bubble.Root>
				<Message.Footer class="gap-2">
					<span>{previewCopy("Delivered", "已送达")}</span>
					<Button variant="ghost" size="xs">{previewCopy("Undo", "撤销")}</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
		<Message.Root align="start">
			<Message.Content>
				<Message.Header>
					<span>Olivia</span>
					<span class="ml-auto font-normal">{previewCopy("1m ago", "1 分钟前")}</span>
				</Message.Header>
				<Bubble.Root variant="muted">
					<Bubble.Content>
						{previewCopy(
							"I checked the logs. The retry finished and the missing invoices are included now.",
							"我查了日志。重试已完成，之前缺失的发票都补上了。"
						)}
					</Bubble.Content>
					<Bubble.Reactions>
						<Button variant="ghost" size="xs">{previewCopy("Thanks", "谢谢")}</Button>
					</Bubble.Reactions>
				</Bubble.Root>
				<Message.Footer class="gap-2">
					<span>{previewCopy("From Support queue", "来自客服队列")}</span>
					<Button variant="ghost" size="xs">{previewCopy("Copy", "复制")}</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
		<Message.Root align="end">
			<Message.Content>
				<Message.Header>Marina</Message.Header>
				<Bubble.Root variant="outline">
					<Bubble.Content>
						{previewCopy(
							"I drafted the reply with the exact filter path and a link to the export history.",
							"回复草稿已写好，包含具体的筛选路径和导出历史链接。"
						)}
					</Bubble.Content>
				</Bubble.Root>
				<Message.Footer class="gap-2">
					<span>{previewCopy("Draft ready", "草稿已就绪")}</span>
					<Button variant="outline" size="xs">{previewCopy("Review", "评审")}</Button>
					<Button size="xs">{previewCopy("Send", "发送")}</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
		<Message.Root align="start">
			<Message.Content>
				<Message.Header>{previewCopy("Assistant note", "助手备注")}</Message.Header>
				<Bubble.Root variant="ghost">
					<Bubble.Content>
						{previewCopy(
							"Ghost messages keep long-form assistant notes aligned with the surrounding text instead of adding a frame.",
							"无边框消息让助手的长篇备注与周围文字对齐，而不额外添加边框。"
						)}
					</Bubble.Content>
				</Bubble.Root>
				<Message.Footer class="gap-2">
					<span>{previewCopy("Internal only", "仅限内部")}</span>
					<Button variant="ghost" size="xs">{previewCopy("Pin", "置顶")}</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
		<Message.Root align="end">
			<Message.Content>
				<Message.Header class="justify-end"
					>{previewCopy("Automation warning", "自动化警告")}</Message.Header
				>
				<Bubble.Root variant="destructive">
					<Bubble.Content>
						{previewCopy(
							"The old export link expires in 10 minutes. Regenerate before sending this transcript externally.",
							"旧的导出链接将在 10 分钟后过期。对外发送记录前请重新生成链接。"
						)}
					</Bubble.Content>
				</Bubble.Root>
				<Message.Footer class="gap-2">
					<span>{previewCopy("Needs action", "待处理")}</span>
					<Button variant="destructive" size="xs">{previewCopy("Regenerate", "重新生成")}</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
