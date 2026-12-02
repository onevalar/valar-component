<script lang="ts">
	import CircleIcon from "@lucide/svelte/icons/circle";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import CircleDotIcon from "@lucide/svelte/icons/circle-dot";
	import RouteIcon from "@lucide/svelte/icons/route";
	import { Chat } from "@ai-sdk/svelte";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import { createChat, getMessageText } from "$lib/ai-sdk.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { UIMessage } from "ai";

	let {
		ofText = "of",
		doneText = "done",
		replay = "Replay",
		runTheTypeChecker = "Run the type checker",
		installBaseUiReact = "Install @base-ui/react",
		renameAsChildToRender = "Rename asChild to render",
		planMigrateToBaseUI = "Plan: migrate to Base UI",
		replaceTheRadixImports = "Replace the Radix imports",
		migrateTheDialogComponentsToBase = "Migrate the dialog components to Base UI.",
		migratedDialogAndAlertDialogTheType = "Migrated Dialog and AlertDialog. The type checker passes.",
	} = $props();

	type ChatMessage = UIMessage<
		unknown,
		{
			plan: {
				title: string;
				steps: { title: string; status: "done" | "running" | "pending" }[];
			};
		}
	>;

	type PlanPart = Extract<ChatMessage["parts"][number], { type: "data-plan" }>;

	const STEPS = $derived([
		installBaseUiReact,
		replaceTheRadixImports,
		renameAsChildToRender,
		runTheTypeChecker,
	]);

	function planAt(current: number) {
		return {
			title: planMigrateToBaseUI,
			steps: STEPS.map((title, index) => ({
				title,
				status: index < current ? "done" : index === current ? "running" : "pending",
			})),
		} satisfies PlanPart["data"];
	}

	const script = $derived(
		createChat<ChatMessage>()
			.user(migrateTheDialogComponentsToBase)
			.assistant(({ writer }) => {
				STEPS.forEach((_, index) => {
					writer.data({ type: "data-plan", id: "plan", data: planAt(index) }).sleep(1200);
				});
				writer.data({ type: "data-plan", id: "plan", data: planAt(STEPS.length) });
				writer.text(migratedDialogAndAlertDialogTheType);
			})
	);

	const transcript = $derived(script.get());
	const [question] = $derived(script.get(1));
	const transport = $derived(script.transport({ delayMs: 20 }));

	const chat = $derived(new Chat<ChatMessage>({ messages: transcript, transport }));
	const busy = $derived(chat.status === "submitted" || chat.status === "streaming");
</script>

{#snippet planRow(plan: PlanPart["data"], streaming: boolean)}
	{@const done = plan.steps.filter((step) => step.status === "done").length}
	{@const running = streaming && done < plan.steps.length}
	<Trace.Collapsible open>
		<Trace.CollapsibleTrigger>
			<Trace.Line status={running ? "running" : undefined}>
				<Trace.Icon>
					<RouteIcon />
				</Trace.Icon>
				<Trace.Title>{plan.title}</Trace.Title>
				<Trace.Description>
					{done}
					{ofText}
					{plan.steps.length}
					{doneText}
				</Trace.Description>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<Trace.Root>
				{#each plan.steps as step, index (index)}
					<Trace.Line
						status={step.status === "pending"
							? "pending"
							: streaming && step.status === "running"
								? "running"
								: undefined}
					>
						<Trace.Icon>
							{#if step.status === "done"}
								<CircleCheckIcon />
							{:else if step.status === "running"}
								<CircleDotIcon />
							{:else}
								<CircleIcon />
							{/if}
						</Trace.Icon>
						<Trace.Title>{step.title}</Trace.Title>
					</Trace.Line>
				{/each}
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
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
			{@const plan = message.parts.find((part) => part.type === "data-plan")}
			{@const text = getMessageText(message)}
			<Message.Root>
				<Message.Content class="gap-4">
					{#if plan}
						<Trace.Root>
							{@render planRow(plan.data, streaming)}
						</Trace.Root>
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
				chat.messages = [];
				void chat.sendMessage(question);
			}}
		>
			{replay}
		</Button>
	{/if}
</div>
