<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="With Media" class="items-center">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline"
					>{previewCopy("Default (Media)", "默认尺寸（含媒体）")}</Button
				>
			{/snippet}
		</AlertDialog.Trigger>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Media>
					<IconPlaceholder
						lucide="BluetoothIcon"
						tabler="IconBluetooth"
						hugeicons="BluetoothIcon"
						phosphor="BluetoothIcon"
						remixicon="RiBluetoothLine"
					/>
				</AlertDialog.Media>
				<AlertDialog.Title
					>{previewCopy("Are you absolutely sure?", "确定要继续吗？")}</AlertDialog.Title
				>
				<AlertDialog.Description>
					{previewCopy(
						"This will permanently delete your account and remove your data from our servers.",
						"此操作会永久删除你的账户和服务器上的数据。"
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
