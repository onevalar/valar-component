import { Bubble, BubbleContent } from "@valar/react-ui/bubble";
import { Button } from "@valar/react-ui/button";
import {
	Message,
	MessageAvatar,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "@valar/react-ui/message";
import { Spinner } from "@valar/react-ui/spinner";
import { Textarea } from "@valar/react-ui/textarea";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceLine,
	TraceTitle,
} from "@valar/react-ui/trace";
import { useState } from "react";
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
import { AIInput } from "./AIInput";
import {
	ChatMessage,
	ChatMessageAvatar,
	ChatMessageBubble,
	ChatMessageContent,
	ChatMessageFooter,
	ChatMessageGroup,
	ChatMessageHeader,
} from "./ChatMessage";
import { ReasoningSteps } from "./ReasoningSteps";
import { StreamingText } from "./StreamingText";
import { ThinkingIndicator } from "./ThinkingIndicator";

function AIInputView() {
	const chatCase = getChatCase();
	const [refText, setRefText] = useState("");
	if (reference) {
		return (
			<div className="vchat-stage">
				<Textarea
					aria-label="Message"
					placeholder="Ask for follow-up changes"
					value={refText}
					onChange={(e) => setRefText(e.target.value)}
				/>
				<div className="vchat-controls">
					<Button
						size="sm"
						disabled={!refText.trim()}
						onClick={() => {
							log("send", refText.trim());
							setRefText("");
						}}
					>
						发送
					</Button>
				</div>
			</div>
		);
	}
	const minimal = chatCase === "minimal";
	return (
		<div className="vchat-stage">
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
		</div>
	);
}

function MessageView() {
	const chatCase = getChatCase();
	const [messages, setMessages] = useState(() => getInitialMessages(chatCase));
	const [replyIdx, setReplyIdx] = useState(0);
	const [sentIdx, setSentIdx] = useState(0);

	const append = (align: "start" | "end") => {
		const isStart = align === "start";
		const text = isStart
			? NEXT_REPLIES[replyIdx % NEXT_REPLIES.length]
			: NEXT_SENT[sentIdx % NEXT_SENT.length];
		if (isStart) setReplyIdx((i) => i + 1);
		else setSentIdx((i) => i + 1);
		const variant = isStart ? (chatCase === "ghost" ? "ghost" : "default") : "primary";
		setMessages((prev) => [
			...prev,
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
		]);
		log("append", align, variant);
	};

	if (reference) {
		return (
			<div className="vchat-stage">
				<MessageGroup>
					{messages.map((m) => (
						<Message key={m.id} align={m.align}>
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
					))}
				</MessageGroup>
			</div>
		);
	}

	return (
		<div className="vchat-stage">
			<ChatMessageGroup>
				{messages.map((m) => (
					<ChatMessage key={m.id} align={m.align} animated={m.animated}>
						<ChatMessageAvatar>{m.avatar}</ChatMessageAvatar>
						<ChatMessageContent>
							<ChatMessageHeader>{m.author}</ChatMessageHeader>
							<ChatMessageBubble align={m.align} variant={m.variant}>{m.text}</ChatMessageBubble>
							<ChatMessageFooter>{m.time}</ChatMessageFooter>
						</ChatMessageContent>
					</ChatMessage>
				))}
			</ChatMessageGroup>
			<div className="vchat-controls">
				<Button size="sm" variant="outline" onClick={() => append("start")}>
					新增回复
				</Button>
				<Button size="sm" variant="outline" onClick={() => append("end")}>
					新增发送
				</Button>
			</div>
		</div>
	);
}

function ReasoningStepsView() {
	const chatCase = getChatCase();
	const isCompleted = chatCase === "completed";
	const [stage, setStage] = useState(isCompleted ? 2 : 0);
	const [open, setOpen] = useState(chatCase === "open" || isCompleted);
	const steps = getReasoningSteps(stage);

	if (reference) {
		return (
			<div className="vchat-stage">
				<Trace>
					<TraceCollapsible open={open} onOpenChange={(v) => { setOpen(v); log("open", v); }}>
						<TraceCollapsibleTrigger>
							<TraceLine status={stage >= 2 ? undefined : "running"}>
								<TraceTitle>{stage >= 2 ? "Reasoned" : "Reasoning"}</TraceTitle>
							</TraceLine>
						</TraceCollapsibleTrigger>
						<TraceCollapsibleContent>
							{steps
								.filter((s) => s.status !== "pending")
								.map((s) => (
									<TraceLine key={s.id} status={s.status === "active" ? "running" : undefined}>
										<TraceTitle>{s.label}</TraceTitle>
										{s.description ? <TraceDescription>{s.description}</TraceDescription> : null}
									</TraceLine>
								))}
						</TraceCollapsibleContent>
					</TraceCollapsible>
				</Trace>
			</div>
		);
	}

	return (
		<div className="vchat-stage">
			<ReasoningSteps
				title={stage >= 2 ? "Reasoned" : "Reasoning"}
				steps={steps}
				open={open}
				duration={isCompleted ? 4 : undefined}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
			/>
			<div className="vchat-controls">
				<Button
					size="sm"
					variant="outline"
					onClick={() => {
						const next = (stage + 1) % 3;
						setStage(next);
						log("step", next);
					}}
				>
					{stage >= 2 ? "重置步骤" : "推进步骤"}
				</Button>
			</div>
		</div>
	);
}

function StreamingTextView() {
	const chatCase = getChatCase();
	const samples =
		chatCase === "fast"
			? STREAMING_SAMPLES.fast
			: chatCase === "multiline"
				? STREAMING_SAMPLES.multiline
				: STREAMING_SAMPLES.default;
	const [sampleIndex, setSampleIndex] = useState(0);
	const [runKey, setRunKey] = useState(0);

	if (reference) {
		return (
			<div className="vchat-stage">
				<Message align="start">
					<MessageContent>
						<Bubble variant="muted">
							<BubbleContent>{samples[sampleIndex]}</BubbleContent>
						</Bubble>
					</MessageContent>
				</Message>
			</div>
		);
	}

	return (
		<div className="vchat-stage">
			<div className="vchat-stream-card">
				<StreamingText
					key={`${sampleIndex}-${runKey}`}
					text={samples[sampleIndex]}
					speed={chatCase === "fast" ? 40 : 90}
					settleDelay={chatCase === "fast" ? 180 : 320}
					showCursor={chatCase !== "fast"}
					onComplete={() => log("complete")}
				/>
			</div>
			<div className="vchat-controls">
				<Button
					size="sm"
					variant="outline"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay");
					}}
				>
					重播
				</Button>
				<Button
					size="sm"
					variant="outline"
					onClick={() => {
						const next = (sampleIndex + 1) % samples.length;
						setSampleIndex(next);
						log("switch", next);
					}}
				>
					切换文案
				</Button>
			</div>
		</div>
	);
}

function ThinkingIndicatorView() {
	const chatCase = getChatCase();
	const [alt, setAlt] = useState(false);
	const words =
		chatCase === "single"
			? THINKING_PRESETS.single
			: alt
				? THINKING_PRESETS.alt
				: THINKING_PRESETS.default;

	if (reference) {
		return (
			<div className="vchat-stage">
				<div className="vchat-think-card">
					<div className="vchat-controls">
						<Spinner />
						<span className="vchat-muted">{words[0]}…</span>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="vchat-stage">
			<div className="vchat-think-card">
				<ThinkingIndicator
					words={words}
					interval={2200}
					showIcon={chatCase !== "text-only"}
				/>
			</div>
			{chatCase !== "single" ? (
				<div className="vchat-controls">
					<Button
						size="sm"
						variant="outline"
						onClick={() => {
							const next = !alt;
							setAlt(next);
							log("preset", next ? "alt" : "default");
						}}
					>
						切换状态词
					</Button>
				</div>
			) : null}
		</div>
	);
}

export default function ChatReactDemo() {
	if (demo === "ai-input") return <AIInputView />;
	if (demo === "message") return <MessageView />;
	if (demo === "reasoning-steps") return <ReasoningStepsView />;
	if (demo === "streaming-text") return <StreamingTextView />;
	return <ThinkingIndicatorView />;
}
