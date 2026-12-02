<script lang="ts">
	import { untrack } from "svelte";
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import LoaderCircleIcon from "@lucide/svelte/icons/loader-circle";
	import MessageCircleDashedIcon from "@lucide/svelte/icons/message-circle-dashed";
	import PaperclipIcon from "@lucide/svelte/icons/paperclip";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import RotateCwIcon from "@lucide/svelte/icons/rotate-cw";
	import TelescopeIcon from "@lucide/svelte/icons/telescope";
	import TerminalIcon from "@lucide/svelte/icons/terminal";
	import { Chat } from "@ai-sdk/svelte";
	import { prefersReducedMotion } from "svelte/motion";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as CodeBlock from "$lib/registry/ui/code-block/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import Markdown from "$lib/components/markdown/markdown.svelte";
	import { createChat, getMessageText } from "$lib/ai-sdk.js";
	import { MESSAGE_ANIMATIONS, type MessageAnimationPreset } from "$lib/message-animations.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { UIDataTypes, UIMessage } from "ai";

	const defaultCopy = {
		toggleReply:
			'mode-watcher is already set up in `src/routes/+layout.svelte`, so the toggle only has to call `setMode`.\n\n**Changes**\n\n- Added `src/lib/components/mode-toggle.svelte` with a Light and Dark option.\n- Put `<ModeToggle />` next to the Appearance heading in `src/routes/settings/+page.svelte`.\n\n```ts\nimport { setMode } from "mode-watcher"\n\nsetMode("dark")\n```\n',
		systemReply:
			'It was set to `light`. I updated the `ModeWatcher` in `src/routes/+layout.svelte`:\n\n```svelte\n<ModeWatcher defaultMode="system" />\n```\n\nNew visitors now get the theme from their OS. The toggle also has a **System** option, so anyone who picked Light or Dark can switch back.\n',
		buildReply:
			"The build passes, so it is ready to ship.\n\n- Compiled in **4.2s**.\n- Generated all **12** static pages.\n",
		thinking: "Thinking",
		thought: "Thought",
		failedToRun: "Failed to run",
		ran: "Ran",
		running: "Running",
		newThread: "New Thread",
		askTheAgentToChangeYour: "Ask the agent to change your code.",
		resetConversation: "Reset conversation",
		reset: "Reset",
		whatShouldWeBuild: "What should we build?",
		theAgentCanReadYourCode:
			"The agent can read your code, run commands and make changes. Press send to start.",
		askTheAgent: "Ask the agent...",
		message: "Message",
		messages: "Messages",
		scrollToBottom: "Scroll to bottom",
		addContext: "Add context",
		addPhotosFiles: "Add Photos & Files",
		deepResearch: "Deep Research",
		webSearch: "Web Search",
		send: "Send",
		addADarkModeToggleTo: "Add a dark mode toggle to the settings page.",
		iNeedToKnowHowThemes:
			"I need to know how themes are set up before I add a toggle. If mode-watcher is already in the layout, the toggle only has to call setMode.",
		makeItFollowTheSystemSetting: "Make it follow the system setting by default.",
		theDefaultThemeLivesOnThe:
			"The default theme lives on the ModeWatcher. I should check what it is set to now.",
		runTheBuildBeforeIShip: "Run the build before I ship it.",
		thisDemoOnlyKnowsTheScripted:
			"This demo only knows the scripted turns. Press reset to start over.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	type ChatMessage = UIMessage<
		unknown,
		UIDataTypes,
		{
			runCommand: {
				input: { command: string };
				output: { stdout: string };
			};
		}
	>;

	type ToolPart = Extract<ChatMessage["parts"][number], { type: "tool-runCommand" }>;

	const script = untrack(() =>
		createChat<ChatMessage>()
			.user(copy.addADarkModeToggleTo)
			.sleep(600)
			.assistant(({ writer }) => {
				writer.reasoning(copy.iNeedToKnowHowThemes);
				writer.sleep(400);
				writer
					.tool("runCommand", { input: { command: "rg -l ModeWatcher src/routes" } })
					.sleep(800)
					.output({ stdout: "src/routes/+layout.svelte" });
				writer.sleep(500);
				writer.text(copy.toggleReply);
			})
			.user(copy.makeItFollowTheSystemSetting)
			.sleep(600)
			.assistant(({ writer }) => {
				writer.reasoning(copy.theDefaultThemeLivesOnThe);
				writer.sleep(400);
				writer
					.tool("runCommand", {
						input: { command: "rg -n defaultMode src/routes/+layout.svelte" },
					})
					.sleep(800)
					.output({
						stdout: '12:  <ModeWatcher defaultMode="light" />',
					});
				writer.sleep(500);
				writer.text(copy.systemReply);
			})
			.user(copy.runTheBuildBeforeIShip)
			.sleep(600)
			.assistant(({ writer }) => {
				writer
					.tool("runCommand", { input: { command: "pnpm build" } })
					.sleep(1600)
					.output({
						stdout:
							"vite v8.1.5 building for production...\n\n✓ Built in 4.2s\n✓ Prerendered 12 pages",
					});
				writer.sleep(500);
				writer.text(copy.buildReply);
			})
	);

	const initialMessages = script.get(0);
	const transport = untrack(() =>
		script.transport({
			delayMs: 16,
			fallback: copy.thisDemoOnlyKnowsTheScripted,
		})
	);

	const chat = new Chat<ChatMessage>({ messages: initialMessages, transport });

	let draft = $state<string | null>(null);
	let form = $state<HTMLFormElement | null>(null);
	// The reader's choice for each reasoning row. Until they click, it follows `running`.
	let reasoningOpen = $state<Record<string, boolean>>({});

	const nextMessage = $derived(script.next(chat.messages));
	const busy = $derived(chat.status === "submitted" || chat.status === "streaming");
	const text = $derived(draft ?? (nextMessage ? getMessageText(nextMessage) : ""));
	const canSend = $derived(text.trim().length > 0 && !busy);

	function onSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!canSend) {
			return;
		}

		if (draft === null && nextMessage) {
			void chat.sendMessage(nextMessage);
		} else {
			void chat.sendMessage({ text: text.trim() });
		}
		draft = null;
	}

	const enterPreset: MessageAnimationPreset = MESSAGE_ANIMATIONS["slide-up"];

	function enterMessage(node: HTMLElement) {
		if (prefersReducedMotion.current) return { duration: 0 };
		return enterPreset.transition(node);
	}
</script>

{#snippet reasoningRow(id: string, text: string, running: boolean)}
	<Trace.Collapsible
		open={reasoningOpen[id] ?? running}
		onOpenChange={(open) => (reasoningOpen[id] = open)}
	>
		<Trace.CollapsibleTrigger>
			<Trace.Line status={running ? "running" : undefined}>
				<Trace.Icon>
					{#if running}
						<LoaderCircleIcon class="animate-spin" />
					{:else}
						<CircleCheckIcon />
					{/if}
				</Trace.Icon>
				<Trace.Title>{running ? copy.thinking : copy.thought}</Trace.Title>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent class="whitespace-pre-wrap">{text}</Trace.CollapsibleContent>
	</Trace.Collapsible>
{/snippet}

{#snippet toolRow(part: ToolPart, streaming: boolean)}
	{@const command = part.input?.command}
	{#if part.state === "output-available" || part.state === "output-error"}
		{@const failed = part.state === "output-error"}
		<Trace.Collapsible>
			<Trace.CollapsibleTrigger>
				<Trace.Line status={failed ? "error" : undefined}>
					<Trace.Icon>
						<TerminalIcon />
					</Trace.Icon>
					<Trace.Title>
						{failed ? copy.failedToRun : copy.ran}
						{command}
					</Trace.Title>
				</Trace.Line>
			</Trace.CollapsibleTrigger>
			<Trace.CollapsibleContent>
				<CodeBlock.Root size="sm">
					<CodeBlock.Content
						wrap
						class="max-h-64"
						code={failed ? part.errorText : part.output.stdout}
					/>
				</CodeBlock.Root>
			</Trace.CollapsibleContent>
		</Trace.Collapsible>
	{:else}
		<Trace.Line status={streaming ? "running" : "error"}>
			<Trace.Icon>
				<TerminalIcon />
			</Trace.Icon>
			<Trace.Title>
				{streaming ? copy.running : copy.failedToRun}
				{command}
			</Trace.Title>
		</Trace.Line>
	{/if}
{/snippet}

<MessageScroller.Provider>
	<div
		class="relative flex w-full flex-col gap-4 [[data-slot=preview]:has(&)]:bg-background [[data-slot=preview]:has(&)>div]:p-0!"
	>
		<div class="flex h-200 w-full flex-col gap-4">
			<div
				class="flex items-center justify-between gap-4 border-b-[0.5px] border-border/80 px-6 py-3"
			>
				<div class="flex flex-col gap-0.5">
					<div class="text-[13px] font-medium">{copy.newThread}</div>
					<div class="text-xs text-muted-foreground">{copy.askTheAgentToChangeYour}</div>
				</div>
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<Button
								{...props}
								variant="ghost"
								size="icon-sm"
								class="size-7 rounded-full text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3.5"
								aria-label={copy.resetConversation}
								onclick={() => {
									chat.messages = initialMessages;
									draft = null;
									reasoningOpen = {};
								}}
								disabled={busy}
							>
								<RotateCwIcon />
							</Button>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content>
						<p>{copy.reset}</p>
					</Tooltip.Content>
				</Tooltip.Root>
			</div>
			<div class="min-h-0 flex-1">
				{#if chat.messages.length === 0}
					<Empty.Root class="h-full">
						<Empty.Header>
							<Empty.Media variant="icon">
								<MessageCircleDashedIcon />
							</Empty.Media>
							<Empty.Title>{copy.whatShouldWeBuild}</Empty.Title>
							<Empty.Description>
								{copy.theAgentCanReadYourCode}
							</Empty.Description>
						</Empty.Header>
					</Empty.Root>
				{:else}
					<MessageScroller.Root>
						<MessageScroller.Viewport aria-label={copy.messages}>
							<MessageScroller.Content aria-busy={busy} class="gap-6 px-6 py-2">
								{#each chat.messages as message (message.id)}
									{#if message.role === "user"}
										<MessageScroller.Item messageId={message.id} scrollAnchor>
											{#snippet child({ props })}
												<div {...props} in:enterMessage|global>
													<Message.Root align="end">
														<Message.Content>
															<Bubble.Root align="end" variant="muted">
																<Bubble.Content class="text-[15px] leading-6">
																	{getMessageText(message)}
																</Bubble.Content>
															</Bubble.Root>
														</Message.Content>
													</Message.Root>
												</div>
											{/snippet}
										</MessageScroller.Item>
									{:else}
										{@const streaming = busy && message === chat.messages.at(-1)}
										{@const hasSteps = message.parts.some(
											(part) => part.type === "reasoning" || part.type === "tool-runCommand"
										)}
										{@const reply = getMessageText(message)}
										<MessageScroller.Item messageId={message.id}>
											<Message.Root>
												<Message.Content class="gap-3">
													{#if hasSteps}
														<Trace.Root>
															{#each message.parts as part, index (index)}
																{#if part.type === "reasoning"}
																	{@render reasoningRow(
																		`${message.id}-${index}`,
																		part.text,
																		part.state === "streaming"
																	)}
																{:else if part.type === "tool-runCommand"}
																	{@render toolRow(part, streaming)}
																{/if}
															{/each}
														</Trace.Root>
													{/if}
													{#if reply}
														<div class="text-[15px] leading-6">
															<Markdown content={reply} />
														</div>
													{/if}
												</Message.Content>
											</Message.Root>
										</MessageScroller.Item>
									{/if}
								{/each}
							</MessageScroller.Content>
						</MessageScroller.Viewport>
						<MessageScroller.Button label={copy.scrollToBottom} />
					</MessageScroller.Root>
				{/if}
			</div>
			<div class="px-6 pt-0 pb-6">
				<form bind:this={form} onsubmit={onSubmit} class="w-full">
					<InputGroup.Root appearance="composer">
						<InputGroup.Textarea
							bind:value={() => text, (value) => (draft = value ?? "")}
							placeholder={copy.askTheAgent}
							aria-label={copy.message}
							rows={2}
							onkeydown={(event) => {
								if (event.key === "Enter" && !event.shiftKey) {
									event.preventDefault();
									form?.requestSubmit();
								}
							}}
						/>
						<InputGroup.Addon align="block-end">
							<div class="ml-auto flex items-center gap-2">
								<DropdownMenu.Root>
									<DropdownMenu.Trigger>
										{#snippet child({ props })}
											<InputGroup.Button
												{...props}
												aria-label={copy.addContext}
												type="button"
												size="icon-xs"
												shape="pill"
												variant="ghost"
												class="size-6 rounded-full p-0 text-muted-foreground hover:bg-accent hover:text-foreground [&_svg]:size-3.5"
											>
												<PlusIcon />
											</InputGroup.Button>
										{/snippet}
									</DropdownMenu.Trigger>
									<DropdownMenu.Content align="end" side="top" class="w-44">
										<DropdownMenu.Item>
											<PaperclipIcon />
											{copy.addPhotosFiles}
										</DropdownMenu.Item>
										<DropdownMenu.Separator />
										<DropdownMenu.Item>
											<TelescopeIcon />
											{copy.deepResearch}
										</DropdownMenu.Item>
										<DropdownMenu.Item>
											<GlobeIcon />
											{copy.webSearch}
										</DropdownMenu.Item>
									</DropdownMenu.Content>
								</DropdownMenu.Root>
								<InputGroup.Button
									aria-label={copy.send}
									type="submit"
									variant="default"
									size="icon-xs"
									shape="pill"
									disabled={!canSend}
									class="size-6 rounded-full bg-primary p-0 text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 [&_svg]:size-3.5"
								>
									<ArrowUpIcon />
								</InputGroup.Button>
							</div>
						</InputGroup.Addon>
					</InputGroup.Root>
				</form>
			</div>
		</div>
	</div>
</MessageScroller.Provider>
