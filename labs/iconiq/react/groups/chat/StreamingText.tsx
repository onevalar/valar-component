import { type CSSProperties, Fragment, useEffect, useMemo, useRef, useState } from "react";
import {
	isReducedMotion,
	streamGradientOffset,
	tokenizeStreamText,
	watchReducedMotion,
} from "../../../groups/chat/chat-data";

export interface StreamingTextProps {
	text: string;
	live?: boolean;
	speed?: number;
	delay?: number;
	settleDelay?: number;
	showCursor?: boolean;
	onComplete?: () => void;
}

export function StreamingText({
	text,
	live = false,
	speed = 120,
	delay = 0,
	settleDelay = 300,
	showCursor = true,
	onComplete,
}: StreamingTextProps) {
	const tokens = useMemo(() => live ? [] : tokenizeStreamText(text), [live, text]);
	const [count, setCount] = useState(0);
	const [streamId, setStreamId] = useState(0);
	const [prevText, setPrevText] = useState(text);
	const [reduced, setReduced] = useState(() => isReducedMotion());

	const onCompleteRef = useRef(onComplete);
	onCompleteRef.current = onComplete;
	const startRef = useRef(0);
	const completedTextRef = useRef<string | null>(null);

	if (prevText !== text) {
		setPrevText(text);
		setStreamId((id) => id + 1);
		setCount(0);
		completedTextRef.current = null;
	}

	useEffect(() => watchReducedMotion(setReduced), []);

	useEffect(() => {
		if (reduced) {
			if (tokens.length > 0 && count < tokens.length) {
				setCount(tokens.length);
			}
			if (tokens.length > 0 && completedTextRef.current !== text) {
				completedTextRef.current = text;
				onCompleteRef.current?.();
			}
			return;
		}
		if (tokens.length === 0 || count >= tokens.length) return;
		if (count === 0) startRef.current = performance.now();
		const target = startRef.current + delay + (count + 1) * Math.max(speed, 16);
		const timer = window.setTimeout(() => {
			const next = count + 1;
			setCount(next);
			if (next >= tokens.length && completedTextRef.current !== text) {
				completedTextRef.current = text;
				onCompleteRef.current?.();
			}
		}, Math.max(0, target - performance.now()));
		return () => window.clearTimeout(timer);
	}, [count, delay, reduced, speed, text, tokens.length]);

	const streaming = !reduced && count < tokens.length;

	return (
		<span className="vchat-stream-root">
			{live ? (
				<span style={{ whiteSpace: "pre-wrap" }}>{text}</span>
			) : reduced ? (
				text
			) : (
				<>
					<span className="vchat-sr-only">{text}</span>
					<span aria-hidden="true">
						{tokens.slice(0, count).map((token, idx) =>
							token.type === "break" ? (
								<span key={`b-${streamId}-${idx}`}>{token.value}</span>
							) : (
								<Fragment key={`w-${streamId}-${idx}`}>
									<span
										className="vchat-stream-word"
										style={{ "--vchat-settle": `${settleDelay}ms` } as CSSProperties}
									>
										<span className="vchat-stream-word-fg">{token.value}</span>
										<span
											className="vchat-stream-word-grad"
											style={{ backgroundPosition: streamGradientOffset(idx) }}
										>
											{token.value}
										</span>
									</span>{" "}
								</Fragment>
							),
						)}
						{showCursor && streaming ? <span className="vchat-stream-cursor" /> : null}
					</span>
				</>
			)}
		</span>
	);
}
