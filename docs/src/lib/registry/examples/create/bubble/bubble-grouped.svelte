<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Grouped">
	<div class="flex w-full max-w-md flex-col gap-8">
		<Bubble.Group>
			<Bubble.Root variant="secondary">
				<Bubble.Content
					>{previewCopy("I finished the audit pass.", "这一轮检查完成了。")}</Bubble.Content
				>
			</Bubble.Root>
			<Bubble.Root variant="secondary">
				<Bubble.Content
					>{previewCopy(
						"The registry output looks clean, but I found one stale route.",
						"注册表输出没问题，不过我发现有一条路由已过期。"
					)}</Bubble.Content
				>
			</Bubble.Root>
			<Bubble.Root variant="secondary">
				<Bubble.Content
					>{previewCopy("Want me to remove it now?", "要我现在移除它吗？")}</Bubble.Content
				>
			</Bubble.Root>
		</Bubble.Group>
		<Bubble.Group>
			<Bubble.Root variant="tinted" align="end">
				<Bubble.Content>{previewCopy("Yes, clean that up.", "好，清理掉吧。")}</Bubble.Content>
			</Bubble.Root>
			<Bubble.Root variant="tinted" align="end">
				<Bubble.Content
					>{previewCopy("Then rerun the registry build.", "然后重新构建注册表。")}</Bubble.Content
				>
			</Bubble.Root>
		</Bubble.Group>
	</div>
</Example>
