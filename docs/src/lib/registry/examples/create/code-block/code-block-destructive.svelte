<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const error = `TypeError: Cannot read properties of undefined (reading 'map')
    at MessageList (components/message-list.tsx:18:22)
    at renderWithHooks (react-dom.development.js:16305:18)
    at mountIndeterminateComponent (react-dom.development.js:20069:13)`;
</script>

<Example title="Destructive">
	<CodeBlock.Root variant="destructive">
		<CodeBlock.Header>
			<CodeBlock.Title>{previewCopy("Error", "错误")}</CodeBlock.Title>
			<CodeBlock.Actions>
				<CodeBlock.CopyButton
					copyLabel={previewCopy("Copy", "复制")}
					copiedLabel={previewCopy("Copied", "已复制")}
					value={error}
				/>
			</CodeBlock.Actions>
		</CodeBlock.Header>
		<CodeBlock.Content wrap code={error} />
	</CodeBlock.Root>
</Example>
