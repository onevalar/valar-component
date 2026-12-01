<script lang="ts">
	import Bot from "@lucide/svelte/icons/bot";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	let {
		actions = "Copilot task actions",
		open = "Open Popover",
		title = "Start a new task with Copilot",
		description = "Describe your task in natural language.",
		task = "Task Description",
		placeholder = "I need to...",
		review = "Copilot will open a pull request for review.",
	} = $props();
</script>

<ButtonGroup.Root aria-label={actions}>
	<Button variant="outline">
		<Bot /> Copilot
	</Button>
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline" size="icon" aria-label={open}>
					<ChevronDown />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content align="end" class="rounded-xl text-sm">
			<Popover.Header>
				<Popover.Title>{title}</Popover.Title>
				<Popover.Description>{description}</Popover.Description>
			</Popover.Header>
			<Field.Field>
				<Field.Label for="task" class="sr-only">{task}</Field.Label>
				<Textarea id="task" {placeholder} class="resize-none" />
				<Field.Description>{review}</Field.Description>
			</Field.Field>
		</Popover.Content>
	</Popover.Root>
</ButtonGroup.Root>
