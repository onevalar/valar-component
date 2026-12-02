<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="Small With Media" class="items-center">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline"
					>{previewCopy("Small (Media)", "小尺寸（含媒体）")}</Button
				>
			{/snippet}
		</AlertDialog.Trigger>
		<AlertDialog.Content size="sm">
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
					>{previewCopy("Allow accessory to connect?", "允许连接配件吗？")}</AlertDialog.Title
				>
				<AlertDialog.Description>
					{previewCopy(
						"Do you want to allow the USB accessory to connect to this device?",
						"是否允许此 USB 配件连接到设备？"
					)}
				</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>{previewCopy("Don't allow", "不允许")}</AlertDialog.Cancel>
				<AlertDialog.Action onclick={() => (open = false)}
					>{previewCopy("Allow", "允许")}</AlertDialog.Action
				>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</Example>
