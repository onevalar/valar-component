<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	let {
		shareAcrossDevices = "Share across devices",
		focusIsSharedAcrossDevices = "Focus is shared across devices, and turns off when you leave the app.",
	} = $props();

	const id = $props.id();
</script>

<Field.Field orientation="horizontal" appearance="settings" class="max-w-sm rounded-lg border">
	<Field.Content>
		<Field.Label for={id}>{shareAcrossDevices}</Field.Label>
		<Field.Description id={`${id}-description`}>
			{focusIsSharedAcrossDevices}
		</Field.Description>
	</Field.Content>
	<Switch {id} appearance="settings" aria-describedby={`${id}-description`} />
</Field.Field>
