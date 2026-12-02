<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="No Close Button" class="items-center justify-center">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("No Close Button", "无关闭按钮")}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content showCloseButton={false}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("No Close Button", "无关闭按钮")}</Dialog.Title>
				<Dialog.Description>
					{previewCopy(
						"This dialog doesn't have a close button in the top-right corner.",
						"此对话框的右上角没有关闭按钮。"
					)}
				</Dialog.Description>
			</Dialog.Header>
			<Dialog.Footer>
				<Dialog.Close>
					{#snippet child({ props })}
						<Button variant="outline" {...props}>{previewCopy("Close", "关闭")}</Button>
					{/snippet}
				</Dialog.Close>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Root>
</Example>
