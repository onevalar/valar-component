import { type CSSProperties, useEffect, useId, useState } from "react";
import { isReducedMotion, watchReducedMotion } from "../../../groups/chat/chat-data";

const SPARKLE =
	"M 12 3 C 12.9 7.4 16.6 11.1 21 12 C 16.6 12.9 12.9 16.6 12 21 C 11.1 16.6 7.4 12.9 3 12 C 7.4 11.1 11.1 7.4 12 3 Z";
const TWINKLE =
	"M 19 2.5 C 19.18 4.32 19.68 4.82 21.5 5 C 19.68 5.18 19.18 5.68 19 7.5 C 18.82 5.68 18.32 5.18 16.5 5 C 18.32 4.82 18.82 4.32 19 2.5 Z";

export interface ThinkingIndicatorProps {
	words: string[];
	interval?: number;
	showIcon?: boolean;
}

export function ThinkingIndicator({
	words,
	interval = 3200,
	showIcon = true,
}: ThinkingIndicatorProps) {
	const [index, setIndex] = useState(0);
	const [reduced, setReduced] = useState(() => isReducedMotion());
	const gradId = useId();

	useEffect(() => watchReducedMotion(setReduced), []);

	useEffect(() => {
		setIndex(0);
	}, [words]);

	useEffect(() => {
		if (reduced || words.length <= 1) return;
		const timer = window.setInterval(() => {
			setIndex((i) => (i + 1) % words.length);
		}, Math.max(interval, 200));
		return () => window.clearInterval(timer);
	}, [interval, reduced, words.length]);

	const word = words.length > 0 ? words[index % words.length] : "";
	const longest = words.reduce((a, b) => (a.length >= b.length ? a : b), "");

	return (
		<div className="vchat-think" role="status">
			{words.length > 0 ? <span className="vchat-sr-only">{words[0]}…</span> : null}
			{showIcon ? (
				<svg className="vchat-think-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<defs>
						<linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="5" x2="20" y1="4" y2="20">
							<stop offset="0" stopColor="currentColor" stopOpacity="1" />
							<stop offset="1" stopColor="currentColor" stopOpacity="0.4" />
						</linearGradient>
					</defs>
					<path
						className={reduced ? undefined : "vchat-think-main"}
						d={SPARKLE}
						fill={`url(#${gradId})`}
					/>
					<path
						className={reduced ? undefined : "vchat-think-twinkle"}
						d={TWINKLE}
						fill="currentColor"
						opacity={reduced ? 0.5 : undefined}
					/>
				</svg>
			) : null}
			{words.length > 0 ? (
				<span className="vchat-think-slot" aria-hidden="true">
					<span className="vchat-think-reserve">{longest}</span>
					{reduced ? (
						<span className="vchat-think-static">{words[0]}</span>
					) : (
						<span
							key={word}
							className="vchat-think-word"
							style={{ "--vchat-spread": `${word.length * 2}px` } as CSSProperties}
						>
							{word}
						</span>
					)}
				</span>
			) : null}
		</div>
	);
}
