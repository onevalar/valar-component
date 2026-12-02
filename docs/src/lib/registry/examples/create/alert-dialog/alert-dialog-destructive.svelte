<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title={previewCopy("Destructive", "危险操作")} class="items-center">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="destructive">{previewCopy("Delete Chat", "删除聊天")}</Button>
			{/snippet}
		</AlertDialog.Trigger>
		<AlertDialog.Content size="sm">
			<AlertDialog.Header>
				<AlertDialog.Media
					class="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive"
				>
					<IconPlaceholder
						lucide="Trash2Icon"
						tabler="IconTrash"
						hugeicons="Delete02Icon"
						phosphor="TrashIcon"
						remixicon="RiDeleteBinLine"
					/>
				</AlertDialog.Media>
				<AlertDialog.Title>{previewCopy("Delete chat?", "删除聊天？")}</AlertDialog.Title>
				<AlertDialog.Description>
					{previewCopy(
						"This will permanently delete this chat conversation. View",
						"此聊天将被永久删除。请前往"
					)}
					<a href="#/">{previewCopy("Settings", "设置")}</a>
					{previewCopy("delete any memories saved during this chat.", "删除本次聊天中保存的记忆。")}
				</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel variant="ghost">{previewCopy("Cancel", "取消")}</AlertDialog.Cancel>
				<AlertDialog.Action variant="destructive" onclick={() => (open = false)}
					>{previewCopy("Delete", "删除")}</AlertDialog.Action
				>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</Example>
