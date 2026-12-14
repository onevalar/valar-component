"use client";
import { useLayoutEffect, useRef } from "react";
import { format, roll, type NumberDisplayProps } from "./display-digits.ts";
export type { NumberDisplayProps };
export function NumberDisplay({ value, rolling, pad, locale, onComplete }: NumberDisplayProps) {
	const next = format(value, pad, locale);
	const previous = useRef(next),
		node = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		if (!rolling)
			node.current?.getAnimations?.({ subtree: true }).forEach((animation) => animation.finish());
	}, [rolling]);
	useLayoutEffect(() => {
		const cancel = roll(node.current!, previous.current, next, onComplete, rolling);
		previous.current = next;
		return cancel;
	}, [next]);
	return (
		<span
			data-slot="number-display"
			className="inline-block overflow-hidden align-bottom tabular-nums"
		>
			<span className="sr-only" aria-live="polite">
				{next}
			</span>
			<span ref={node} dir="ltr" aria-hidden="true" className="flex">
				{[...next].map((c, i) => (
					<i
						className="relative not-italic before:absolute before:left-0 before:top-[var(--outgoing)] before:content-[attr(data-old)]"
						key={next.length - i}
					>
						{c}
					</i>
				))}
			</span>
		</span>
	);
}
