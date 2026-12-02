<script lang="ts">
	import BellIcon from "@lucide/svelte/icons/bell";
	import MailIcon from "@lucide/svelte/icons/mail";
	import MessageSquareIcon from "@lucide/svelte/icons/message-square";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		notifications: "Notifications",
		notificationPreferences: "Notification Preferences",
		emailNotifications: "Email notifications",
		smsNotifications: "SMS notifications",
		pushNotifications: "Push notifications",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let notifications = $state({
		email: true,
		sms: false,
		push: true,
	});
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}>
		{copy.notifications}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-48">
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.notificationPreferences}</DropdownMenu.Label>
			<DropdownMenu.CheckboxItem bind:checked={notifications.email}>
				<MailIcon />
				{copy.emailNotifications}
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem bind:checked={notifications.sms}>
				<MessageSquareIcon />
				{copy.smsNotifications}
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem bind:checked={notifications.push}>
				<BellIcon />
				{copy.pushNotifications}
			</DropdownMenu.CheckboxItem>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
