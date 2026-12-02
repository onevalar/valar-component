<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Dialog">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Open Dialog", "打开对话框")}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Hover Card Example", "悬浮卡片示例")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"Hover over the button below to see the hover card.",
						"将指针移到下方按钮上即可查看悬浮卡片。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<HoverCard.Root openDelay={100} closeDelay={100}>
				<HoverCard.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="w-fit" {...props}
							>{previewCopy("Hover me", "悬停查看")}</Button
						>
					{/snippet}
				</HoverCard.Trigger>
				<HoverCard.Content>
					<div class="flex flex-col style-valar:gap-1.5">
						<h4 class="font-medium">{previewCopy("Hover Card", "悬浮卡片")}</h4>
						<p>
							{previewCopy(
								"This hover card appears inside a dialog. Hover over the button to see it.",
								"这张悬浮卡片显示在对话框内。将指针移到按钮上即可查看。"
							)}
						</p>
					</div>
				</HoverCard.Content>
			</HoverCard.Root>
		</Dialog.Content>
	</Dialog.Root>
</Example>
