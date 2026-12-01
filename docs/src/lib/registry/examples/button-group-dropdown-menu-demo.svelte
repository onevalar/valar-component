<script lang="ts">
	import AlertTriangle from "@lucide/svelte/icons/alert-triangle";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import Share from "@lucide/svelte/icons/share";
	import Trash from "@lucide/svelte/icons/trash";
	import UserRoundX from "@lucide/svelte/icons/user-round-x";
	import VolumeOff from "@lucide/svelte/icons/volume-off";
	import CheckIcon from "@tabler/icons-svelte/icons/check";
	import CopyIcon from "@tabler/icons-svelte/icons/copy";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let {
		actions = "Conversation actions",
		follow = "Follow",
		more = "More conversation actions",
		mute = "Mute Conversation",
		read = "Mark as Read",
		report = "Report Conversation",
		block = "Block User",
		share = "Share Conversation",
		copy = "Copy Conversation",
		remove = "Delete Conversation",
	} = $props();
</script>

<ButtonGroup.Root aria-label={actions}>
	<Button variant="outline">{follow}</Button>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button {...props} aria-label={more} variant="outline" class="pl-2!">
					<ChevronDown />
				</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="end" class="w-auto">
			<DropdownMenu.Group>
				<DropdownMenu.Item>
					<VolumeOff />
					{mute}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<CheckIcon />
					{read}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<AlertTriangle />
					{report}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<UserRoundX />
					{block}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<Share />
					{share}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<CopyIcon />
					{copy}
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item variant="destructive">
					<Trash />
					{remove}
				</DropdownMenu.Item>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</ButtonGroup.Root>
