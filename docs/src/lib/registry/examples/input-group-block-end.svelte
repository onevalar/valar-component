<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		post = "Post",
		inputText = "Input",
		textarea = "Textarea",
		enterAmount = "Enter amount",
		writeAComment = "Write a comment...",
		footerPositionedBelowTheInput = "Footer positioned below the input.",
		footerPositionedBelowTheTextarea = "Footer positioned below the textarea.",
	} = $props();
</script>

<Field.Group class="max-w-sm">
	<Field.Field>
		<Field.Label for="block-end-input">{inputText}</Field.Label>
		<InputGroup.Root class="h-auto">
			<InputGroup.Input id="block-end-input" placeholder={enterAmount} />
			<InputGroup.Addon align="block-end">
				<InputGroup.Text>USD</InputGroup.Text>
			</InputGroup.Addon>
		</InputGroup.Root>
		<Field.Description>{footerPositionedBelowTheInput}</Field.Description>
	</Field.Field>
	<Field.Field>
		<Field.Label for="block-end-textarea">{textarea}</Field.Label>
		<InputGroup.Root>
			<InputGroup.Textarea id="block-end-textarea" placeholder={writeAComment} />
			<InputGroup.Addon align="block-end">
				<InputGroup.Text>0/280</InputGroup.Text>
				<InputGroup.Button variant="default" size="sm" class="ml-auto">{post}</InputGroup.Button>
			</InputGroup.Addon>
		</InputGroup.Root>
		<Field.Description>{footerPositionedBelowTheTextarea}</Field.Description>
	</Field.Field>
</Field.Group>
