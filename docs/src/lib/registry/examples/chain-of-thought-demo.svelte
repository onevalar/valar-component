<script lang="ts">
	import { untrack } from "svelte";
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import LoaderCircleIcon from "@lucide/svelte/icons/loader-circle";
	import { Chat } from "@ai-sdk/svelte";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import { createChat, getMessageText } from "$lib/ai-sdk.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { UIDataTypes, UIMessage } from "ai";
	import type { Snippet } from "svelte";

	const defaultCopy = {
		steps: "Researched in {value} steps",
		log2: "Failed to read the build log for {value}",
		log1: "Read the build log for {value}",
		log0: "Reading the build log for {value}",
		code2: "Failed to search the code for {value}",
		code1: "Searched the code for {value}",
		code0: "Searching the code for {value}",
		web2: "Failed to search the web for {value}",
		web1: "Searched the web for {value}",
		web0: "Searching the web for {value}",
		opensInANewTab: "(opens in a new tab)",
		researching: "Researching",
		valueFailed: ", {value} failed",
		replay: "Replay",
		whyIsTheCheckoutDeploySo: "Why is the checkout deploy so slow?",
		imageComponentNextjsOrg: "Image component | nextjs.org",
		buildCacheVercelCom: "Build cache | vercel.com",
		imageOptimizationTakesAlmostFourMinutes:
			"Image optimization takes almost four minutes because its cache key includes the commit hash. Key it on the image directory instead.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	type ChatMessage = UIMessage<
		unknown,
		UIDataTypes,
		{
			searchWeb: {
				input: { query: string };
				output: { results: { title: string; url: string }[] };
			};
			readBuildLog: {
				input: { deployment: string };
				output: { log: string };
			};
			searchCode: {
				input: { query: string };
				output: { files: string[] };
			};
		}
	>;

	type StepPart = Extract<
		ChatMessage["parts"][number],
		{ type: "tool-searchWeb" | "tool-readBuildLog" | "tool-searchCode" }
	>;

	type StepStatus = "running" | "error" | undefined;

	const script = untrack(() =>
		createChat<ChatMessage>()
			.user(copy.whyIsTheCheckoutDeploySo)
			.assistant(({ writer }) => {
				writer
					.tool("readBuildLog", { input: { deployment: "dpl_8Kx2" } })
					.sleep(900)
					.output({
						log: "install    41s\ncompile    38s\nimages   3m 52s",
					});
				writer
					.tool("searchWeb", { input: { query: "next.js image cache key" } })
					.sleep(900)
					.output({
						results: [
							{
								title: copy.imageComponentNextjsOrg,
								url: "https://nextjs.org/docs/app/api-reference/components/image",
							},
							{
								title: copy.buildCacheVercelCom,
								url: "https://vercel.com/docs/deployments/troubleshoot-a-build",
							},
						],
					});
				writer
					.tool("searchCode", { input: { query: "cacheKey" } })
					.sleep(900)
					.output({ files: ["next.config.ts", "scripts/optimize-images.ts"] });
				writer.text(copy.imageOptimizationTakesAlmostFourMinutes);
			})
	);

	const transcript = script.get();
	const [question] = script.get(1);
	const transport = script.transport({ delayMs: 20 });

	const chat = new Chat<ChatMessage>({ messages: transcript, transport });
	const busy = $derived(chat.status === "submitted" || chat.status === "streaming");

	// The reader's choice for each summary. Until they click, it follows `running`.
	let summaryOpen = $state<Record<string, boolean>>({});

	function isStep(part: ChatMessage["parts"][number]): part is StepPart {
		return (
			part.type === "tool-searchWeb" ||
			part.type === "tool-readBuildLog" ||
			part.type === "tool-searchCode"
		);
	}

	function stepStatus(part: StepPart, streaming: boolean): StepStatus {
		return part.state === "output-available"
			? undefined
			: part.state === "output-error" || !streaming
				? "error"
				: "running";
	}
</script>

{#snippet statusIcon(status: StepStatus)}
	{#if status === "running"}
		<LoaderCircleIcon class="animate-spin" />
	{:else if status === "error"}
		<CircleAlertIcon />
	{:else}
		<CircleCheckIcon />
	{/if}
{/snippet}

{#snippet step(title: string, status: StepStatus, defaultOpen: boolean, children?: Snippet)}
	{#snippet line()}
		<Trace.Line {status}>
			<Trace.Icon>
				{@render statusIcon(status)}
			</Trace.Icon>
			<Trace.Title>{title}</Trace.Title>
		</Trace.Line>
	{/snippet}
	{#if !children}
		{@render line()}
	{:else}
		<Trace.Collapsible open={defaultOpen}>
			<Trace.CollapsibleTrigger>{@render line()}</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>{@render children()}</Trace.CollapsibleContent>
		</Trace.Collapsible>
	{/if}
{/snippet}

{#snippet stepRow(part: StepPart, streaming: boolean)}
	{@const status = stepStatus(part, streaming)}
	{@const verb = (running: string, done: string, failed: string) =>
		status === "running" ? running : status === "error" ? failed : done}
	{@const hasContent = part.state === "output-error" || part.state === "output-available"}
	{#snippet error()}
		{#if part.state === "output-error"}
			<CodeBlock.Root size="sm" variant="destructive">
				<CodeBlock.Content wrap class="max-h-64" code={part.errorText} />
			</CodeBlock.Root>
		{/if}
	{/snippet}
	{#if part.type === "tool-searchWeb"}
		{#snippet results()}
			{#if part.state === "output-available"}
				<Trace.Root>
					{#each part.output.results as result, index (index)}
						<a href={result.url} target="_blank" rel="noreferrer">
							<Trace.Line>
								<Trace.Icon>
									<GlobeIcon />
								</Trace.Icon>
								<Trace.Title>
									{result.title}
									<span class="sr-only"> {copy.opensInANewTab}</span>
								</Trace.Title>
								<Trace.Icon>
									<ArrowUpRightIcon />
								</Trace.Icon>
							</Trace.Line>
						</a>
					{/each}
				</Trace.Root>
			{:else}
				{@render error()}
			{/if}
		{/snippet}
		{@render step(
			verb(copy.web0, copy.web1, copy.web2).replace("{value}", () => String(part.input?.query)),
			status,
			false,
			hasContent ? results : undefined
		)}
	{:else if part.type === "tool-readBuildLog"}
		{#snippet log()}
			{#if part.state === "output-available"}
				<CodeBlock.Root size="sm">
					<CodeBlock.Content wrap class="max-h-64" code={part.output.log} />
				</CodeBlock.Root>
			{:else}
				{@render error()}
			{/if}
		{/snippet}
		{@render step(
			verb(copy.log0, copy.log1, copy.log2).replace("{value}", () =>
				String(part.input?.deployment)
			),
			status,
			true,
			hasContent ? log : undefined
		)}
	{:else}
		{#snippet files()}
			{#if part.state === "output-available"}
				<div class="flex flex-wrap gap-1.5">
					{#each part.output.files as file, index (index)}
						<Badge variant="secondary" class="font-mono">{file}</Badge>
					{/each}
				</div>
			{:else}
				{@render error()}
			{/if}
		{/snippet}
		{@render step(
			verb(copy.code0, copy.code1, copy.code2).replace("{value}", () => String(part.input?.query)),
			status,
			false,
			hasContent ? files : undefined
		)}
	{/if}
{/snippet}

{#snippet chainOfThought(id: string, steps: StepPart[], streaming: boolean, answering: boolean)}
	{@const running = streaming && !answering}
	{@const failed = steps.filter((part) => part.state === "output-error").length}
	{@const status = running ? "running" : failed > 0 ? "error" : undefined}
	<Trace.Root>
		<Trace.Collapsible
			open={summaryOpen[id] ?? running}
			onOpenChange={(open) => (summaryOpen[id] = open)}
		>
			<Trace.CollapsibleTrigger>
				<Trace.Line {status}>
					<Trace.Icon>
						{@render statusIcon(status)}
					</Trace.Icon>
					<Trace.Title>
						{running
							? copy.researching
							: copy.steps.replace("{value}", () => String(steps.length)) +
								(failed > 0 ? copy.valueFailed.replace("{value}", () => String(failed)) : "")}
					</Trace.Title>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<Trace.Root>
					{#each steps as part (part.toolCallId)}
						{@render stepRow(part, streaming)}
					{/each}
				</Trace.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
	</Trace.Root>
{/snippet}

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4 py-6 text-sm">
	{#each chat.messages as message (message.id)}
		{#if message.role === "user"}
			<Message.Root align="end">
				<Message.Content>
					<Bubble.Root align="end" variant="muted">
						<Bubble.Content>{getMessageText(message)}</Bubble.Content>
					</Bubble.Root>
				</Message.Content>
			</Message.Root>
		{:else}
			{@const streaming = busy && message === chat.messages.at(-1)}
			{@const steps = message.parts.filter(isStep)}
			{@const text = getMessageText(message)}
			<Message.Root>
				<Message.Content class="gap-4">
					{#if steps.length > 0}
						{@render chainOfThought(message.id, steps, streaming, text.length > 0)}
					{/if}
					{#if text}
						<p>{text}</p>
					{/if}
				</Message.Content>
			</Message.Root>
		{/if}
	{/each}
	{#if !busy}
		<Button
			variant="outline"
			size="sm"
			class="mt-auto self-start"
			onclick={() => {
				summaryOpen = {};
				chat.messages = [];
				void chat.sendMessage(question);
			}}
		>
			{copy.replay}
		</Button>
	{/if}
</div>
