import { Bubble, BubbleContent } from "@valar/react-ui/bubble";
import {
	Message,
	MessageAvatar,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "@valar/react-ui/message";
import type { ReactNode } from "react";

export function ChatMessageGroup({ children }: { children: ReactNode }) {
	return <MessageGroup className="vchat-msg-group">{children}</MessageGroup>;
}

export function ChatMessage({
	align = "start",
	animated = true,
	children,
}: {
	align?: "start" | "end";
	animated?: boolean;
	children: ReactNode;
}) {
	return (
		<Message
			align={align}
			className="vchat-msg"
			data-animated={animated ? "true" : "false"}
		>
			{children}
		</Message>
	);
}

export function ChatMessageAvatar({ children }: { children: ReactNode }) {
	return <MessageAvatar className="vchat-msg-avatar">{children}</MessageAvatar>;
}

export function ChatMessageContent({ children }: { children: ReactNode }) {
	return <MessageContent>{children}</MessageContent>;
}

export function ChatMessageHeader({ children }: { children: ReactNode }) {
	return <MessageHeader>{children}</MessageHeader>;
}

export function ChatMessageBubble({
	align = "start",
	variant = "default",
	children,
}: {
	align?: "start" | "end";
	variant?: "default" | "primary" | "ghost";
	children: ReactNode;
}) {
	const bubbleVariant =
		variant === "primary" ? "default" : variant === "ghost" ? "ghost" : "muted";
	return (
		<Bubble align={align} variant={bubbleVariant}>
			<BubbleContent>{children}</BubbleContent>
		</Bubble>
	);
}

export function ChatMessageFooter({ children }: { children: ReactNode }) {
	return <MessageFooter>{children}</MessageFooter>;
}
