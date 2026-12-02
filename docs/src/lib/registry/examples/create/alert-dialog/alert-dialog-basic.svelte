<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="Basic" class="items-center">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline">{previewCopy("Default", "默认")}</Button>
			{/snippet}
		</AlertDialog.Trigger>
		<AlertDialog.Content>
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
				<AlertDialog.Action onclick={() => (open = false)}
					>{previewCopy("Continue", "继续")}</AlertDialog.Action
				>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</Example>
