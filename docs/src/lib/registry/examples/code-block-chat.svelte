<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { useHighlightedCode } from "$lib/registry/hooks/use-highlighted-code.svelte.js";

	const defaultCopy = {
		howDoIStreamAResponse: "How do I stream a response?",
		createARouteHandlerThatReturns: "Create a route handler that returns the stream:",
		copied: "Copied",
		copy: "Copy",
		theClientReadsItWithUsechat: "The client reads it with useChat.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const code = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`;

	const lines = useHighlightedCode(
		() => code,
		() => "ts"
	);
</script>

<div class="flex w-full max-w-md flex-col gap-4 text-sm">
	<Message.Root align="end">
		<Message.Content>
			<Bubble.Root variant="muted">
				<Bubble.Content>{copy.howDoIStreamAResponse}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Content class="gap-3">
			<p>{copy.createARouteHandlerThatReturns}</p>
			<CodeBlock.Root>
				<CodeBlock.Header>
					<CodeBlock.Title>app/api/chat/route.ts</CodeBlock.Title>
					<CodeBlock.Actions>
						<CodeBlock.CopyButton copiedLabel={copy.copied} copyLabel={copy.copy} value={code} />
					</CodeBlock.Actions>
				</CodeBlock.Header>
				<CodeBlock.Content>
					{#each lines.current as line, index (index)}
						<CodeBlock.Line code={line} />
					{/each}
				</CodeBlock.Content>
			</CodeBlock.Root>
			<p>{copy.theClientReadsItWithUsechat}</p>
		</Message.Content>
	</Message.Root>
</div>
