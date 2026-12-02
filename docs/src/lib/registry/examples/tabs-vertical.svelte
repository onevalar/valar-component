<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		preferences = "Preferences",
		account = "Account",
		passwordLabel = "Password",
		notifications = "Notifications",
		manageYourAccountDetails = "Manage your account details.",
		updateYourPassword = "Update your password.",
		chooseWhichNotificationsYouReceive = "Choose which notifications you receive.",
	} = $props();
</script>

<Tabs.Root value="account" orientation="vertical" class="w-full max-w-[400px]">
	<Tabs.List aria-label={preferences}>
		<Tabs.Trigger value="account">{account}</Tabs.Trigger>
		<Tabs.Trigger value="password">{passwordLabel}</Tabs.Trigger>
		<Tabs.Trigger value="notifications">{notifications}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="account" class="py-2">{manageYourAccountDetails}</Tabs.Content>
	<Tabs.Content value="password" class="py-2">{updateYourPassword}</Tabs.Content>
	<Tabs.Content value="notifications" class="py-2"
		>{chooseWhichNotificationsYouReceive}</Tabs.Content
	>
</Tabs.Root>
