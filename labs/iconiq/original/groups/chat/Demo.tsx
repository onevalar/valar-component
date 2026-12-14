import {
	Code2,
	Globe,
	Image as ImageIcon,
	Paperclip,
	SlidersHorizontal,
	Sparkles,
} from "lucide-react";
import { useState } from "react";
import { demo, log } from "../../../fixture";
import {
	AI_INPUT_AGENTS,
	AI_INPUT_DEFAULT_SETTINGS,
	AI_INPUT_MENU_ACTIONS,
	AI_INPUT_MENU_ITEMS,
	AI_INPUT_SETTING_GROUPS,
	type ChatPlusMenuItem,
	getChatCase,
	getInitialMessages,
	getReasoningSteps,
	NEXT_REPLIES,
	NEXT_SENT,
	STREAMING_SAMPLES,
	THINKING_PRESETS,
} from "../../../groups/chat/chat-data";
import { AIInput, type AIInputMenuItem } from "../../registry/ai-input";
import {
	Message,
	MessageAvatar,
	MessageBubble,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "../../registry/message";
import {
	ReasoningStep,
	ReasoningStepDetails,
	ReasoningStepImage,
	ReasoningStepSource,
	ReasoningStepSources,
	ReasoningSteps,
	ReasoningStepsContent,
	ReasoningStepsTrigger,
} from "../../registry/reasoning-steps";
import { StreamingText } from "../../registry/streaming-text";
import { ThinkingIndicator } from "../../registry/thinking-indicator";

const ICON_MAP = {
	paperclip: Paperclip,
	image: ImageIcon,
	globe: Globe,
	code: Code2,
	sparkles: Sparkles,
	sliders: SlidersHorizontal,
} as const;

function toOriginalMenuItems(items: ChatPlusMenuItem[]): AIInputMenuItem[] {
	return items.map((item) => ({
		value: item.value,
		label: item.label,
		icon: item.icon ? ICON_MAP[item.icon] : undefined,
		type: item.type,
		defaultChecked: item.defaultChecked,
		shortcut: item.shortcut,
		items: item.items ? toOriginalMenuItems(item.items) : undefined,
	}));
}

function AIInputDemo() {
	const chatCase = getChatCase();
	const minimal = chatCase === "minimal";
	const showMessages = chatCase !== "no-messages";

	return (
		<div style={{ width: "100%", maxWidth: 420 }}>
			<AIInput
				agents={minimal ? [] : AI_INPUT_AGENTS}
				defaultAgent={AI_INPUT_AGENTS[0].value}
				settingGroups={minimal ? [] : AI_INPUT_SETTING_GROUPS}
				defaultSettings={AI_INPUT_DEFAULT_SETTINGS}
				menuActions={
					minimal
						? []
						: AI_INPUT_MENU_ACTIONS.map((a) => ({
								label: a.label,
								icon: <Sparkles className="size-4" />,
								onSelect: () => log("menu", a.id),
							}))
				}
				menuItems={minimal ? [] : toOriginalMenuItems(AI_INPUT_MENU_ITEMS)}
				placeholder="Ask for follow-up changes"
				showMessages={showMessages}
				onSend={(msg, meta) => log("send", msg, meta)}
				onAgentChange={(value) => log("agent", value)}
				onSettingsChange={(settings) => log("settings", settings)}
				onMenuSelect={(value) => log("menu", value)}
				onMenuToggle={(value, checked) => log("toggle", value, checked)}
				onMicClick={() => log("mic")}
				onPlusClick={() => log("plus")}
			/>
		</div>
	);
}

function MessageDemo() {
	const chatCase = getChatCase();
	const [messages, setMessages] = useState(() => getInitialMessages(chatCase));
	const [replyIdx, setReplyIdx] = useState(0);
	const [sentIdx, setSentIdx] = useState(0);

	function append(align: "start" | "end") {
		const isStart = align === "start";
		const text = isStart
			? NEXT_REPLIES[replyIdx % NEXT_REPLIES.length]
			: NEXT_SENT[sentIdx % NEXT_SENT.length];
		if (isStart) setReplyIdx((i) => i + 1);
		else setSentIdx((i) => i + 1);
		const next = {
			id: `m-${Date.now()}-${Math.random()}`,
			align,
			author: isStart ? "Valar" : "You",
			avatar: isStart ? "V" : "Y",
			text,
			time: "10:13",
			variant: (isStart ? (chatCase === "ghost" ? "ghost" : "default") : "primary") as
				| "default"
				| "primary"
				| "ghost",
			animated: chatCase !== "static",
		};
		setMessages((prev) => [...prev, next]);
		log("append", align, next.variant);
	}

	return (
		<div style={{ width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}>
			<div style={{ maxHeight: 270, overflowY: "auto", padding: "2px 0" }}>
				<MessageGroup>
					{messages.map((m) => (
						<Message key={m.id} align={m.align} animated={m.animated}>
							<MessageAvatar className="size-7 text-[11px] font-semibold">{m.avatar}</MessageAvatar>
							<MessageContent>
								<MessageHeader>{m.author}</MessageHeader>
								<MessageBubble variant={m.variant}>{m.text}</MessageBubble>
								<MessageFooter>{m.time}</MessageFooter>
							</MessageContent>
						</Message>
					))}
				</MessageGroup>
			</div>
			<div className="actions">
				<button type="button" onClick={() => append("start")}>
					新增回复
				</button>
				<button type="button" onClick={() => append("end")}>
					新增发送
				</button>
			</div>
		</div>
	);
}

function ReasoningStepsDemo() {
	const chatCase = getChatCase();
	const isCompleted = chatCase === "completed";
	const [stage, setStage] = useState(isCompleted ? 2 : 0);
	const [open, setOpen] = useState(chatCase === "open" || isCompleted);
	const steps = getReasoningSteps(stage);

	return (
		<div style={{ width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}>
			<ReasoningSteps
				open={open}
				duration={isCompleted ? 4 : undefined}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
				className="border border-border"
			>
				<ReasoningStepsTrigger>
					{stage >= 2 ? "Reasoned" : "Reasoning"}
				</ReasoningStepsTrigger>
				<ReasoningStepsContent>
					{steps.map((step) => (
						<ReasoningStep
							key={step.id}
							id={step.id}
							label={step.label}
							description={step.description}
							status={step.status}
						>
							{step.details ? (
								<ReasoningStepDetails summary={step.details.summary}>
									{step.details.lines.map((line) => (
										<span key={line}>{line}</span>
									))}
								</ReasoningStepDetails>
							) : null}
							{step.sources ? (
								<ReasoningStepSources>
									{step.sources.map((src) => (
										<ReasoningStepSource key={src.label} href={src.href}>
											{src.label}
										</ReasoningStepSource>
									))}
								</ReasoningStepSources>
							) : null}
							{step.image ? (
								<ReasoningStepImage
									src={step.image.src}
									alt={step.image.alt}
									caption={step.image.caption}
								/>
							) : null}
						</ReasoningStep>
					))}
				</ReasoningStepsContent>
			</ReasoningSteps>
			<div className="actions">
				<button
					type="button"
					onClick={() => {
						const next = (stage + 1) % 3;
						setStage(next);
						log("step", next);
					}}
				>
					{stage >= 2 ? "重置步骤" : "推进步骤"}
				</button>
			</div>
		</div>
	);
}

function StreamingTextDemo() {
	const chatCase = getChatCase();
	const samples =
		chatCase === "fast"
			? STREAMING_SAMPLES.fast
			: chatCase === "multiline"
				? STREAMING_SAMPLES.multiline
				: STREAMING_SAMPLES.default;
	const [sampleIndex, setSampleIndex] = useState(0);
	const [runKey, setRunKey] = useState(0);

	return (
		<div style={{ width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}>
			<div
				style={{
					minHeight: 116,
					borderRadius: 10,
					border: "1px solid var(--border)",
					background: "var(--background)",
					padding: 14,
					fontSize: 14,
					lineHeight: 1.65,
				}}
			>
				<StreamingText
					key={`${sampleIndex}-${runKey}`}
					text={samples[sampleIndex]}
					speed={chatCase === "fast" ? 40 : 90}
					settleDelay={chatCase === "fast" ? 180 : 320}
					showCursor={chatCase !== "fast"}
					onComplete={() => log("complete")}
				/>
			</div>
			<div className="actions">
				<button
					type="button"
					onClick={() => {
						setRunKey((k) => k + 1);
						log("replay");
					}}
				>
					重播
				</button>
				<button
					type="button"
					onClick={() => {
						const next = (sampleIndex + 1) % samples.length;
						setSampleIndex(next);
						log("switch", next);
					}}
				>
					切换文案
				</button>
			</div>
		</div>
	);
}

function ThinkingIndicatorDemo() {
	const chatCase = getChatCase();
	const [alt, setAlt] = useState(false);
	const words =
		chatCase === "single"
			? THINKING_PRESETS.single
			: alt
				? THINKING_PRESETS.alt
				: THINKING_PRESETS.default;

	return (
		<div style={{ width: "100%", maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}>
			<div
				style={{
					minHeight: 96,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					borderRadius: 10,
					border: "1px solid var(--border)",
					background: "var(--background)",
					padding: 16,
				}}
			>
				<ThinkingIndicator
					className="text-[15px]"
					words={words}
					interval={2200}
					showIcon={chatCase !== "text-only"}
				/>
			</div>
			{chatCase !== "single" ? (
				<div className="actions">
					<button
						type="button"
						onClick={() => {
							const next = !alt;
							setAlt(next);
							log("preset", next ? "alt" : "default");
						}}
					>
						切换状态词
					</button>
				</div>
			) : null}
		</div>
	);
}

export default function ChatOriginalDemo() {
	if (demo === "ai-input") return <AIInputDemo />;
	if (demo === "message") return <MessageDemo />;
	if (demo === "reasoning-steps") return <ReasoningStepsDemo />;
	if (demo === "streaming-text") return <StreamingTextDemo />;
	return <ThinkingIndicatorDemo />;
}
