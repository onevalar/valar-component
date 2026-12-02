<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Reactions Buttons">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Bubble.Root>
			<Bubble.Content
				>{previewCopy("This is a one line message.", "这是一条单行消息。")}</Bubble.Content
			>
			<Bubble.Reactions>
				<Button
					variant="outline"
					size="xs"
					onclick={() => toast("You clicked the button in the bubble reaction")}
				>
					{previewCopy("Button", "按钮")}
				</Button>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root align="end">
			<Bubble.Content
				>{previewCopy("This is a one line message.", "这是一条单行消息。")}</Bubble.Content
			>
			<Bubble.Reactions align="start">
				<Button
					aria-label={previewCopy("React with confetti", "用礼花回应")}
					variant="ghost"
					size="icon-xs"
					onclick={() => toast("Confetti!")}>🎉</Button
				>
			</Bubble.Reactions>
		</Bubble.Root>
		<Bubble.Root variant="tinted">
			<Bubble.Content
				>{previewCopy(
					"We are going to the movies first then dinner. Are you in?",
					"我们打算先看电影再吃饭。你来吗？"
				)}</Bubble.Content
			>
			<Bubble.Reactions class="gap-1 bg-background">
				<Button
					variant="secondary"
					size="icon-xs"
					aria-label={previewCopy("Thumbs up", "赞")}
					onclick={() => toast("You agree!")}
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
					variant="secondary"
					size="icon-xs"
					aria-label={previewCopy("Thumbs down", "踩")}
					onclick={() => toast("You disagree!")}
				>
					<IconPlaceholder
						lucide="ThumbsDownIcon"
						tabler="IconThumbDown"
						hugeicons="ThumbsDownIcon"
						phosphor="ThumbsDownIcon"
						remixicon="RiThumbDownLine"
					/>
				</Button>
			</Bubble.Reactions>
		</Bubble.Root>
	</div>
</Example>
