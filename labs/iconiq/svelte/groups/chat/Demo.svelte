<script lang="ts">
	import { Bubble, BubbleContent } from "@valar/svelte-ui/bubble";
	import { Button } from "@valar/svelte-ui/button";
	import {
		Message,
		MessageAvatar,
		MessageContent,
		MessageFooter,
		MessageGroup,
		MessageHeader,
	} from "@valar/svelte-ui/message";
	import { Spinner } from "@valar/svelte-ui/spinner";
	import { Textarea } from "@valar/svelte-ui/textarea";
	import {
		Trace,
		TraceCollapsible,
		TraceCollapsibleContent,
		TraceCollapsibleTrigger,
		TraceDescription,
		TraceLine,
		TraceTitle,
	} from "@valar/svelte-ui/trace";
	import { demo, log, reference } from "../../../fixture";
	import "../../../groups/chat/chat.css";
	import {
		AI_INPUT_AGENTS,
		AI_INPUT_DEFAULT_SETTINGS,
		AI_INPUT_MENU_ACTIONS,
		AI_INPUT_MENU_ITEMS,
		AI_INPUT_SETTING_GROUPS,
		getChatCase,
		getInitialMessages,
		getReasoningSteps,
		NEXT_REPLIES,
		NEXT_SENT,
		STREAMING_SAMPLES,
		THINKING_PRESETS,
	} from "../../../groups/chat/chat-data";
	import AIInput from "./AIInput.svelte";
	import ChatMessage from "./ChatMessage.svelte";
	import ReasoningSteps from "./ReasoningSteps.svelte";
	import StreamingText from "./StreamingText.svelte";
	import ThinkingIndicator from "./ThinkingIndicator.svelte";

	const chatCase = getChatCase();

	// AI Input ref state
	let refText = $state("");

	// Message state
	let messages = $state(getInitialMessages(chatCase));
	let replyIdx = 0;
	let sentIdx = 0;

	function appendMessage(align: "start" | "end") {
		const isStart = align === "start";
		const text = isStart
			? NEXT_REPLIES[replyIdx++ % NEXT_REPLIES.length]
			: NEXT_SENT[sentIdx++ % NEXT_SENT.length];
		const variant = isStart ? (chatCase === "ghost" ? "ghost" : "default") : "primary";
		messages = [
			...messages,
			{
				id: `m-${Date.now()}-${Math.random()}`,
				align,
				author: isStart ? "Valar" : "You",
				avatar: isStart ? "V" : "Y",
				text,
				time: "10:13",
				variant,
				animated: chatCase !== "static",
			},
		];
		log("append", align, variant);
	}

	// Reasoning steps state
	const isCompleted = chatCase === "completed";
	let stage = $state(isCompleted ? 2 : 0);
	let rsOpen = $state(chatCase === "open" || isCompleted);
	const steps = $derived(getReasoningSteps(stage));

	// Streaming text state
	const samples =
		chatCase === "fast"
			? STREAMING_SAMPLES.fast
			: chatCase === "multiline"
				? STREAMING_SAMPLES.multiline
				: STREAMING_SAMPLES.default;
	let sampleIndex = $state(0);
	let runKey = $state(0);

	// Thinking indicator state
	let altPreset = $state(false);
	const thinkWords = $derived(
		chatCase === "single"
			? THINKING_PRESETS.single
			: altPreset
				? THINKING_PRESETS.alt
				: THINKING_PRESETS.default,
	);
</script>

{#if demo === "ai-input"}
	<div class="vchat-stage">
		{#if reference}
			<Textarea aria-label="Message" placeholder="Ask for follow-up changes" bind:value={refText} />
			<div class="vchat-controls">
				<Button
					size="sm"
					disabled={!refText.trim()}
					onclick={() => {
						log("send", refText.trim());
						refText = "";
					}}
				>
					发送
				</Button>
			</div>
		{:else}
			{@const minimal = chatCase === "minimal"}
			<AIInput
				agents={minimal ? [] : AI_INPUT_AGENTS}
				defaultAgent={AI_INPUT_AGENTS[0].value}
				settingGroups={minimal ? [] : AI_INPUT_SETTING_GROUPS}
				defaultSettings={AI_INPUT_DEFAULT_SETTINGS}
				menuActions={minimal ? [] : AI_INPUT_MENU_ACTIONS}
				menuItems={minimal ? [] : AI_INPUT_MENU_ITEMS}
				showMessages={chatCase !== "no-messages"}
				onSend={(msg, meta) => log("send", msg, meta)}
				onAgentChange={(v) => log("agent", v)}
				onSettingsChange={(s) => log("settings", s)}
				onMenuSelect={(v) => log("menu", v)}
				onMenuToggle={(v, checked) => log("toggle", v, checked)}
				onMicClick={() => log("mic")}
				onPlusClick={() => log("plus")}
			/>
		{/if}
	</div>
{:else if demo === "message"}
	<div class="vchat-stage">
		{#if reference}
			<MessageGroup>
				{#each messages as m (m.id)}
					<Message align={m.align}>
						<MessageAvatar>{m.avatar}</MessageAvatar>
						<MessageContent>
							<MessageHeader>{m.author}</MessageHeader>
							<Bubble
								align={m.align}
								variant={m.variant === "primary" ? "default" : m.variant === "ghost" ? "ghost" : "muted"}
							>
								<BubbleContent>{m.text}</BubbleContent>
							</Bubble>
							<MessageFooter>{m.time}</MessageFooter>
						</MessageContent>
					</Message>
				{/each}
			</MessageGroup>
		{:else}
			<ChatMessage {messages} />
			<div class="vchat-controls">
				<Button size="sm" variant="outline" onclick={() => appendMessage("start")}>新增回复</Button>
				<Button size="sm" variant="outline" onclick={() => appendMessage("end")}>新增发送</Button>
			</div>
		{/if}
	</div>
{:else if demo === "reasoning-steps"}
	<div class="vchat-stage">
		{#if reference}
			<Trace>
				<TraceCollapsible
					open={rsOpen}
					onOpenChange={(v) => {
						rsOpen = v;
						log("open", v);
					}}
				>
					<TraceCollapsibleTrigger>
						<TraceLine status={stage >= 2 ? undefined : "running"}>
							<TraceTitle>{stage >= 2 ? "Reasoned" : "Reasoning"}</TraceTitle>
						</TraceLine>
					</TraceCollapsibleTrigger>
					<TraceCollapsibleContent>
						{#each steps.filter((s) => s.status !== "pending") as s (s.id)}
							<TraceLine status={s.status === "active" ? "running" : undefined}>
								<TraceTitle>{s.label}</TraceTitle>
								{#if s.description}<TraceDescription>{s.description}</TraceDescription>{/if}
							</TraceLine>
						{/each}
					</TraceCollapsibleContent>
				</TraceCollapsible>
			</Trace>
		{:else}
			<ReasoningSteps
				title={stage >= 2 ? "Reasoned" : "Reasoning"}
				{steps}
				bind:open={rsOpen}
				duration={isCompleted ? 4 : undefined}
				onOpenChange={(next) => log("open", next)}
			/>
			<div class="vchat-controls">
				<Button
					size="sm"
					variant="outline"
					onclick={() => {
						stage = (stage + 1) % 3;
						log("step", stage);
					}}
				>
					{stage >= 2 ? "重置步骤" : "推进步骤"}
				</Button>
			</div>
		{/if}
	</div>
{:else if demo === "streaming-text"}
	<div class="vchat-stage">
		{#if reference}
			<Message align="start">
				<MessageContent>
					<Bubble variant="muted">
						<BubbleContent>{samples[sampleIndex]}</BubbleContent>
					</Bubble>
				</MessageContent>
			</Message>
		{:else}
			<div class="vchat-stream-card">
				{#key `${sampleIndex}-${runKey}`}
					<StreamingText
						text={samples[sampleIndex]}
						speed={chatCase === "fast" ? 40 : 90}
						settleDelay={chatCase === "fast" ? 180 : 320}
						showCursor={chatCase !== "fast"}
						onComplete={() => log("complete")}
					/>
				{/key}
			</div>
			<div class="vchat-controls">
				<Button
					size="sm"
					variant="outline"
					onclick={() => {
						runKey += 1;
						log("replay");
					}}
				>
					重播
				</Button>
				<Button
					size="sm"
					variant="outline"
					onclick={() => {
						sampleIndex = (sampleIndex + 1) % samples.length;
						log("switch", sampleIndex);
					}}
				>
					切换文案
				</Button>
			</div>
		{/if}
	</div>
{:else}
	<div class="vchat-stage">
		{#if reference}
			<div class="vchat-think-card">
				<div class="vchat-controls">
					<Spinner />
					<span class="vchat-muted">{thinkWords[0]}…</span>
				</div>
			</div>
		{:else}
			<div class="vchat-think-card">
				<ThinkingIndicator words={thinkWords} interval={2200} showIcon={chatCase !== "text-only"} />
			</div>
			{#if chatCase !== "single"}
				<div class="vchat-controls">
					<Button
						size="sm"
						variant="outline"
						onclick={() => {
							altPreset = !altPreset;
							log("preset", altPreset ? "alt" : "default");
						}}
					>
						切换状态词
					</Button>
				</div>
			{/if}
		{/if}
	</div>
{/if}
