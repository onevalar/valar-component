<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		savedWithoutNotifications = "Saved without notifications.",
		notificationsLabel = "Notifications",
		chooseNotificationTypes = "Choose notification types",
		notificationTypes = "Notification types",
		saveNotifications = "Save notifications",
		resetNotifications = "Reset notifications",
		issueStatusUpdates = "Issue status updates",
		projectMilestonesAndUpcomingReview = "Project milestones and upcoming review notifications",
		mentions = "Mentions",
		listSeparator = ", ",
		savedTypes = "Saved {types}.",
	} = $props();

	const id = $props.id();
	const items = $derived([
		{ value: "issues", label: issueStatusUpdates },
		{ value: "projects", label: projectMilestonesAndUpcomingReview },
		{ value: "mentions", label: mentions },
	]);
	let channels = $state<string[]>([]);
	let submitted = $state<string[]>();

	function channelLabels(values: string[]) {
		return values
			.map((value) => items.find((item) => item.value === value)?.label ?? value)
			.join(listSeparator);
	}
</script>

<form
	class="grid w-full max-w-xs gap-3"
	onsubmit={(event) => {
		event.preventDefault();
		submitted = new FormData(event.currentTarget).getAll("channel").map(String);
	}}
	onreset={() => {
		channels = [];
		submitted = undefined;
	}}
>
	<Field.Field>
		<Field.Label for={id}>{notificationsLabel}</Field.Label>
		<Select.Root type="multiple" name="channel" {items} bind:value={channels}>
			<Select.Trigger {id} size="sm" class="w-full">
				<Select.Value placeholder={chooseNotificationTypes}>
					{channels.length ? channelLabels(channels) : chooseNotificationTypes}
				</Select.Value>
			</Select.Trigger>
			<Select.Content aria-label={notificationTypes}>
				{#each items as item (item.value)}
					<Select.Item {...item} />
				{/each}
			</Select.Content>
		</Select.Root>
	</Field.Field>
	<div class="flex flex-wrap gap-2">
		<Button type="submit" size="sm">{saveNotifications}</Button>
		<Button type="reset" size="sm" variant="outline">{resetNotifications}</Button>
	</div>
	{#if submitted !== undefined}
		<p role="status" class="text-xs text-muted-foreground">
			{submitted.length
				? savedTypes.replace("{types}", channelLabels(submitted))
				: savedWithoutNotifications}
		</p>
	{/if}
</form>
