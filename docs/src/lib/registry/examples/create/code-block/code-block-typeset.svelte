<script lang="ts">
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { useHighlightedCode } from "$lib/registry/hooks/use-highlighted-code.svelte.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const source = `import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`;

	const lines = useHighlightedCode(
		() => source,
		() => "ts"
	);
	const command = useHighlightedCode(
		() => "pnpm add ai @ai-sdk/react zod",
		() => "bash"
	);
</script>

<Example title="Typeset">
	<div class="typeset max-w-2xl">
		<h3>{previewCopy("Stream a response", "流式返回响应")}</h3>
		<p>
			{previewCopy("Create a route handler that calls", "创建一个路由处理函数，调用")}
			<code>streamText</code>
			{previewCopy("and returns the stream to the client. The", "并将数据流返回客户端。客户端使用")}
			<code>useChat</code>
			{previewCopy("hook reads it on the other side.", "钩子读取数据流。")}
		</p>
		<CodeBlock.Root>
			<CodeBlock.Header>
				<CodeBlock.Title>
					<IconPlaceholder
						lucide="FileCodeIcon"
						tabler="IconFileCode"
						hugeicons="CodeIcon"
						phosphor="FileCodeIcon"
						remixicon="RiFileCodeLine"
					/>
					app/api/chat/route.ts
				</CodeBlock.Title>
				<CodeBlock.Actions>
					<CodeBlock.CopyButton
						copyLabel={previewCopy("Copy", "复制")}
						copiedLabel={previewCopy("Copied", "已复制")}
						value={source}
					/>
				</CodeBlock.Actions>
			</CodeBlock.Header>
			<CodeBlock.Content lineNumbers>
				{#each lines.current as line, index (index)}
					<CodeBlock.Line code={line} />
				{/each}
			</CodeBlock.Content>
		</CodeBlock.Root>
		<p>{previewCopy("Then install the packages the route uses.", "然后安装路由所需的依赖。")}</p>
		<CodeBlock.Root>
			<CodeBlock.Content>
				{#each command.current as line, index (index)}
					<CodeBlock.Line code={line} />
				{/each}
			</CodeBlock.Content>
		</CodeBlock.Root>
		<p>
			{previewCopy(
				"The model streams text parts as they arrive, so the answer renders while it is written.",
				"模型逐段返回文本，因此回答可以边生成边显示。"
			)}
		</p>
	</div>
</Example>
