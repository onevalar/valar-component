<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";

	const defaultCopy = {
		error: "Error",
		copied: "Copied",
		copy: "Copy",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const error = `TypeError: Cannot read properties of undefined (reading 'map')
    at MessageList (components/message-list.tsx:18:22)
    at renderWithHooks (react-dom.development.js:16305:18)`;
</script>

<div class="w-full max-w-md">
	<CodeBlock.Root variant="destructive">
		<CodeBlock.Header>
			<CodeBlock.Title>{copy.error}</CodeBlock.Title>
			<CodeBlock.Actions>
				<CodeBlock.CopyButton copiedLabel={copy.copied} copyLabel={copy.copy} value={error} />
			</CodeBlock.Actions>
		</CodeBlock.Header>
		<CodeBlock.Content wrap code={error} />
	</CodeBlock.Root>
</div>
