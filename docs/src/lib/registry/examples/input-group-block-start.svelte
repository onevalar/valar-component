<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		copyText = "Copy",
		inputText = "Input",
		textarea = "Textarea",
		fullName = "Full Name",
		enterYourName = "Enter your name",
		headerPositionedAboveTheInput = "Header positioned above the input.",
		headerPositionedAboveTheTextarea = "Header positioned above the textarea.",
	} = $props();
</script>

<Field.Group class="max-w-sm">
	<Field.Field>
		<Field.Label for="block-start-input">{inputText}</Field.Label>
		<InputGroup.Root class="h-auto">
			<InputGroup.Input id="block-start-input" placeholder={enterYourName} />
			<InputGroup.Addon align="block-start">
				<InputGroup.Text>{fullName}</InputGroup.Text>
			</InputGroup.Addon>
		</InputGroup.Root>
		<Field.Description>{headerPositionedAboveTheInput}</Field.Description>
	</Field.Field>
	<Field.Field>
		<Field.Label for="block-start-textarea">{textarea}</Field.Label>
		<InputGroup.Root>
			<InputGroup.Textarea
				id="block-start-textarea"
				placeholder="console.log('Hello, world!');"
				class="font-mono text-sm"
			/>
			<InputGroup.Addon align="block-start">
				<FileCodeIcon class="text-muted-foreground" />
				<InputGroup.Text class="font-mono">script.js</InputGroup.Text>
				<InputGroup.Button aria-label={copyText} size="icon-xs" class="ml-auto">
					<CopyIcon />
				</InputGroup.Button>
			</InputGroup.Addon>
		</InputGroup.Root>
		<Field.Description>{headerPositionedAboveTheTextarea}</Field.Description>
	</Field.Field>
</Field.Group>
