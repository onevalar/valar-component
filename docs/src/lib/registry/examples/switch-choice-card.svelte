<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	let {
		shareAcrossDevices = "Share across devices",
		focusIsSharedAcrossDevices = "Focus is shared across devices, and turns off when you leave the app.",
		enableNotifications = "Enable notifications",
		receiveNotificationsWhenFocusMode = "Receive notifications when focus mode is enabled or disabled.",
	} = $props();
</script>

<Field.Group class="w-full max-w-sm">
	<Field.Label for="switch-share">
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Title>{shareAcrossDevices}</Field.Title>
				<Field.Description>
					{focusIsSharedAcrossDevices}
				</Field.Description>
			</Field.Content>
			<Switch id="switch-share" />
		</Field.Field>
	</Field.Label>
	<Field.Label for="switch-notifications">
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Title>{enableNotifications}</Field.Title>
				<Field.Description>
					{receiveNotificationsWhenFocusMode}
				</Field.Description>
			</Field.Content>
			<Switch id="switch-notifications" checked />
		</Field.Field>
	</Field.Label>
</Field.Group>
