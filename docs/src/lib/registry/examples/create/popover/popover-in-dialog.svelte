<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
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
				<Dialog.Title>{previewCopy("Popover Example", "弹出层示例")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"Click the button below to see the popover.",
						"点击下方按钮查看弹出层。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<Popover.Root>
				<Popover.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="w-fit" {...props}
							>{previewCopy("Open Popover", "打开弹出层")}</Button
						>
					{/snippet}
				</Popover.Trigger>
				<Popover.Content align="start">
					<Popover.Header>
						<Popover.Title>{previewCopy("Popover in Dialog", "对话框中的弹出层")}</Popover.Title>
						<Popover.Description>
							{previewCopy(
								"This popover appears inside a dialog. Click the button to open it.",
								"此弹出层显示在对话框内，点击按钮即可打开。"
							)}
						</Popover.Description>
					</Popover.Header>
				</Popover.Content>
			</Popover.Root>
		</Dialog.Content>
	</Dialog.Root>
</Example>
