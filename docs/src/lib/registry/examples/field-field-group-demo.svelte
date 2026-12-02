<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";

	const defaultCopy = {
		responses: "Responses",
		getNotifiedWhenChatgptRespondsTo:
			"Get notified when ChatGPT responds to requests that take time, like research or image generation.",
		pushNotifications: "Push notifications",
		tasks: "Tasks",
		getNotifiedWhenTasksYouVe: "Get notified when tasks you've created have updates.",
		manageTasks: "Manage tasks",
		emailNotifications: "Email notifications",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Group class="w-full max-w-xs">
	<Field.Set>
		<Field.Label>{copy.responses}</Field.Label>
		<Field.Description>
			{copy.getNotifiedWhenChatgptRespondsTo}
		</Field.Description>
		<Field.Group data-slot="checkbox-group">
			<Field.Field orientation="horizontal">
				<Checkbox id="push" checked disabled />
				<Field.Label for="push" class="font-normal">{copy.pushNotifications}</Field.Label>
			</Field.Field>
		</Field.Group>
	</Field.Set>
	<Field.Separator />
	<Field.Set>
		<Field.Label>{copy.tasks}</Field.Label>
		<Field.Description>
			{copy.getNotifiedWhenTasksYouVe}
			<a href="##">{copy.manageTasks}</a>
		</Field.Description>
		<Field.Group data-slot="checkbox-group">
			<Field.Field orientation="horizontal">
				<Checkbox id="push-tasks" />
				<Field.Label for="push-tasks" class="font-normal">{copy.pushNotifications}</Field.Label>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Checkbox id="email-tasks" />
				<Field.Label for="email-tasks" class="font-normal">{copy.emailNotifications}</Field.Label>
			</Field.Field>
		</Field.Group>
	</Field.Set>
</Field.Group>
