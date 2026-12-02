<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	const defaultCopy = {
		desktopNotifications: "Desktop notifications",
		showUpdatesWhenThisWorkspaceIs: "Show updates when this workspace is open.",
		weeklyActivitySummary: "Weekly activity summary",
		groupTheUpdatesYouMissedInto: "Group the updates you missed into a weekly summary.",
		restoreTheInitialNotificationPreferences: "Restore the initial notification preferences.",
		resetPreferences: "Reset preferences",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let alerts = $state(false);
	let summaries = $state(true);
</script>

<Card.Root size="settings" class="w-full max-w-[640px]">
	<Card.Content>
		<Field.Group class="gap-0">
			<Field.Field
				orientation="responsive"
				appearance="settings"
				class="min-h-16 gap-3 p-4 @md/field-group:items-center!"
			>
				<Field.Content class="min-w-0">
					<Field.Label for="card-settings-alerts">{copy.desktopNotifications}</Field.Label>
					<Field.Description>{copy.showUpdatesWhenThisWorkspaceIs}</Field.Description>
				</Field.Content>
				<Switch id="card-settings-alerts" bind:checked={alerts} />
			</Field.Field>
			<Separator />
			<Field.Field
				orientation="responsive"
				appearance="settings"
				class="min-h-16 gap-3 p-4 @md/field-group:items-center!"
			>
				<Field.Content class="min-w-0">
					<Field.Label for="card-settings-summaries">{copy.weeklyActivitySummary}</Field.Label>
					<Field.Description>{copy.groupTheUpdatesYouMissedInto}</Field.Description>
				</Field.Content>
				<Switch id="card-settings-summaries" bind:checked={summaries} />
			</Field.Field>
			<Separator />
			<div class="flex min-h-16 flex-wrap items-center justify-between gap-3 p-4">
				<p class="text-sm text-muted-foreground">{copy.restoreTheInitialNotificationPreferences}</p>
				<Button
					variant="outline"
					size="sm"
					disabled={!alerts && summaries}
					onclick={() => {
						alerts = false;
						summaries = true;
					}}>{copy.resetPreferences}</Button
				>
			</div>
		</Field.Group>
	</Card.Content>
</Card.Root>
