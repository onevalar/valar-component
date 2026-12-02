<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		workspaceAccess = "Workspace access",
		home = "Home",
		billing = "Billing",
		members = "Members",
		billingSettingsAreAvailableTo = "Billing settings are available to workspace owners.",
		manageTheWorkspacePlan = "Manage the workspace plan.",
		seeWhoHasAccessTo = "See who has access to the workspace.",
	} = $props();
</script>

<Tabs.Root value="home" class="w-full max-w-xs">
	<Tabs.List aria-label={workspaceAccess}>
		<Tabs.Trigger value="home">{home}</Tabs.Trigger>
		<Tabs.Trigger value="settings" disabled>{billing}</Tabs.Trigger>
		<Tabs.Trigger value="members">{members}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="home">{billingSettingsAreAvailableTo}</Tabs.Content>
	<Tabs.Content value="settings">{manageTheWorkspacePlan}</Tabs.Content>
	<Tabs.Content value="members">{seeWhoHasAccessTo}</Tabs.Content>
</Tabs.Root>
