<script lang="ts">
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let {
		email = "Email",
		displayName = "Display name",
		workspaceID = "Workspace ID",
		receiveProductUpdates = "Receive product updates",
		nameShownInTheWorkspace = "Name shown in the workspace",
	} = $props();

	const id = $props.id();
	let subscribed = $state(false);
</script>

<div class="grid w-full max-w-xs gap-2">
	<Label for={id} appearance="settings">{displayName}</Label>
	<Input {id} autocomplete="name" placeholder={nameShownInTheWorkspace} />
	<Label for={`${id}-email`} required>{email}</Label>
	<Input id={`${id}-email`} type="email" autocomplete="email" required />
	<Label for={`${id}-workspace`} data-disabled="true">{workspaceID}</Label>
	<Input id={`${id}-workspace`} value="WKS-42" disabled />
	<div class="flex items-center gap-2">
		<Checkbox id={`${id}-updates`} bind:checked={subscribed} />
		<Label for={`${id}-updates`}>{receiveProductUpdates}</Label>
	</div>
</div>
