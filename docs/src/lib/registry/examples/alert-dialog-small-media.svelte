<script lang="ts">
	import BluetoothIcon from "@lucide/svelte/icons/bluetooth";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		showDialog: "Show Dialog",
		allowAccessoryToConnect: "Allow accessory to connect?",
		doYouWantToAllowThe: "Do you want to allow the USB accessory to connect to this device?",
		donTAllow: "Don't allow",
		allow: "Allow",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.showDialog}</AlertDialog.Trigger
	>
	<AlertDialog.Content size="sm">
		<AlertDialog.Header>
			<AlertDialog.Media>
				<BluetoothIcon />
			</AlertDialog.Media>
			<AlertDialog.Title>{copy.allowAccessoryToConnect}</AlertDialog.Title>
			<AlertDialog.Description>
				{copy.doYouWantToAllowThe}
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel>{copy.donTAllow}</AlertDialog.Cancel>
			<AlertDialog.Action onclick={() => (open = false)}>{copy.allow}</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
