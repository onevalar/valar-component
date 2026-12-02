<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as PageLayout from "$lib/registry/ui/page-layout/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	let {
		reset = "Reset",
		saveChanges = "Save changes",
		notificationPreferences = "Notification preferences",
		emailNotifications = "Email notifications",
		desktopNotifications = "Desktop notifications",
		generalInformation = "General information",
		members = "Members",
		workspaceSettings = "Workspace settings",
		filterSettings = "Filter settings",
		notificationsPermissions = "Notifications, permissions",
		label2Settings = "2 settings",
		workspaceIdentifier = "Workspace identifier",
		requiresBrowserPermission = "Requires browser permission",
	} = $props();

	let query = $state("");
	let emailNotice = $state(true);
	let desktopPush = $state(false);
</script>

<PageLayout.Root width="narrow" class="py-2">
	<PageLayout.Header>
		<PageLayout.Title>{workspaceSettings}</PageLayout.Title>
		<PageLayout.Actions>
			<Button variant="outline" size="sm">{reset}</Button>
			<Button size="sm">{saveChanges}</Button>
		</PageLayout.Actions>
	</PageLayout.Header>

	<PageLayout.Toolbar>
		<InputGroup.Root class="w-full sm:max-w-xs">
			<InputGroup.Addon>
				<SearchIcon />
			</InputGroup.Addon>
			<InputGroup.Input
				aria-label={filterSettings}
				placeholder={notificationsPermissions}
				bind:value={query}
			/>
		</InputGroup.Root>
		<Badge variant="secondary">{label2Settings}</Badge>
	</PageLayout.Toolbar>

	<PageLayout.Section>
		<PageLayout.SectionTitle>{notificationPreferences}</PageLayout.SectionTitle>
		<PageLayout.Section surface="card">
			<PageLayout.PropertyList layout="settings">
				<PageLayout.PropertyRow label={emailNotifications}>
					<Switch aria-label={emailNotifications} bind:checked={emailNotice} />
				</PageLayout.PropertyRow>
				<PageLayout.PropertyRow
					label={desktopNotifications}
					description={requiresBrowserPermission}
				>
					<Switch aria-label={desktopNotifications} bind:checked={desktopPush} />
				</PageLayout.PropertyRow>
			</PageLayout.PropertyList>
		</PageLayout.Section>
	</PageLayout.Section>

	<PageLayout.Section>
		<PageLayout.SectionTitle>{generalInformation}</PageLayout.SectionTitle>
		<PageLayout.PropertyList layout="detail">
			<PageLayout.PropertyRow layout="detail" label={workspaceIdentifier}
				>valar-core</PageLayout.PropertyRow
			>
			<PageLayout.PropertyRow layout="detail" label={members}>18</PageLayout.PropertyRow>
		</PageLayout.PropertyList>
	</PageLayout.Section>
</PageLayout.Root>
