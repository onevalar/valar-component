<script lang="ts">
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Actions">
	<div class="flex w-full max-w-md flex-col gap-10">
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root>
					<Bubble.Content
						>{previewCopy(
							"What is the status of the deployment?",
							"部署进展如何？"
						)}</Bubble.Content
					>
				</Bubble.Root>
				<Message.Footer>
					<Button
						variant="ghost"
						size="icon"
						aria-label={previewCopy("Copy", "复制")}
						title={previewCopy("Copy", "复制")}
					>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="Copy01Icon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
					</Button>
					<Button
						variant="ghost"
						size="icon"
						aria-label={previewCopy("Retry", "重试")}
						title={previewCopy("Retry", "重试")}
					>
						<IconPlaceholder
							lucide="RefreshCcwIcon"
							tabler="IconRefresh"
							hugeicons="ReloadIcon"
							phosphor="ArrowClockwiseIcon"
							remixicon="RiRefreshLine"
						/>
					</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Message.Avatar>
				<Avatar.Root>
					<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
					<Avatar.Fallback>ER</Avatar.Fallback>
				</Avatar.Root>
			</Message.Avatar>
			<Message.Content>
				<Bubble.Root variant="muted">
					<Bubble.Content>
						{previewCopy(
							"The install failure is coming from the workspace package. I can open the exact log line or retry the deployment.",
							"安装失败的问题出在工作区依赖包上。我可以打开对应的日志行，或重试部署。"
						)}
					</Bubble.Content>
				</Bubble.Root>
				<Message.Footer>
					<Button
						variant="ghost"
						size="icon"
						aria-label={previewCopy("Copy", "复制")}
						title={previewCopy("Copy", "复制")}
					>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="Copy01Icon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
					</Button>
					<Button
						variant="ghost"
						size="icon"
						aria-label={previewCopy("Like: thumbs up", "赞同")}
						title={previewCopy("Like: thumbs up", "赞同")}
					>
						<IconPlaceholder
							lucide="ThumbsUpIcon"
							tabler="IconThumbUp"
							hugeicons="ThumbsUpIcon"
							phosphor="ThumbsUpIcon"
							remixicon="RiThumbUpLine"
						/>
					</Button>
					<Button
						variant="ghost"
						size="icon"
						aria-label={previewCopy("Like: thumbs down", "不赞同")}
						title={previewCopy("Like: thumbs down", "不赞同")}
					>
						<IconPlaceholder
							lucide="ThumbsDownIcon"
							tabler="IconThumbDown"
							hugeicons="ThumbsDownIcon"
							phosphor="ThumbsDownIcon"
							remixicon="RiThumbDownLine"
						/>
					</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root>
					<Bubble.Content
						>{previewCopy(
							"Okay drop me a link. I'll check it out.",
							"好，把链接发给我，我来看看。"
						)}</Bubble.Content
					>
				</Bubble.Root>
				<Message.Footer class="gap-2">
					<span class="font-normal text-destructive"
						>{previewCopy("Failed to send", "发送失败")}</span
					>
					<Button variant="secondary" size="xs">{previewCopy("Retry", "重试")}</Button>
				</Message.Footer>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
