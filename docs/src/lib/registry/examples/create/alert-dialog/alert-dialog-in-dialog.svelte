<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let alertOpen = $state(false);
</script>

<Example title="In Dialog" class="items-center">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline">{previewCopy("Open Dialog", "打开对话框")}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Alert Dialog Example", "警示对话框示例")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"Click the button below to open an alert dialog.",
						"点击下方按钮打开警示对话框。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<Dialog.Footer>
				<AlertDialog.Root bind:open={alertOpen}>
					<AlertDialog.Trigger>
						{#snippet child({ props })}
							<Button {...props}>{previewCopy("Open Alert Dialog", "打开警示对话框")}</Button>
						{/snippet}
					</AlertDialog.Trigger>
					<AlertDialog.Content size="sm">
						<AlertDialog.Header>
							<AlertDialog.Title
								>{previewCopy("Are you absolutely sure?", "确定要继续吗？")}</AlertDialog.Title
							>
							<AlertDialog.Description>
								{previewCopy(
									"This action cannot be undone. This will permanently delete your account and remove your data from our servers.",
									"此操作无法撤销。你的账户和服务器上的数据都将被永久删除。"
								)}
							</AlertDialog.Description>
						</AlertDialog.Header>
						<AlertDialog.Footer>
							<AlertDialog.Cancel>{previewCopy("Cancel", "取消")}</AlertDialog.Cancel>
							<AlertDialog.Action onclick={() => (alertOpen = false)}
								>{previewCopy("Continue", "继续")}</AlertDialog.Action
							>
						</AlertDialog.Footer>
					</AlertDialog.Content>
				</AlertDialog.Root>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Root>
</Example>
