import { useEffect, useState, type RefObject } from "react";
import { computeScrollPercent } from "../../../groups/data/data";

export type ScrollProgressPosition = "left" | "right" | "bottom-right";

export type ScrollProgressProps = {
	containerRef: RefObject<HTMLElement | null>;
	position?: ScrollProgressPosition;
	tickCount?: number;
	showLabel?: boolean;
};

export function ScrollProgress({
	containerRef,
	position = "right",
	tickCount = 28,
	showLabel = true,
}: ScrollProgressProps) {
	const [pct, setPct] = useState(0);

	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;
		const update = () => setPct(computeScrollPercent(el));
		update();
		el.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update, { passive: true });
		const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
		ro?.observe(el);
		return () => {
			el.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			ro?.disconnect();
		};
	}, [containerRef]);

	const ticks = Array.from({ length: tickCount }, (_, i) => i);
	const rounded = Math.round(pct);
	const labelSide = position === "left" ? "right" : "left";

	return (
		<div
			className="dg-sp"
			data-position={position}
			role="progressbar"
			aria-label="Scroll progress"
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuenow={rounded}
			aria-valuetext={`${rounded}%`}
		>
			<div className="dg-sp-track">
				<div className="dg-sp-ticks" aria-hidden="true">
					{ticks.map((i) => (
						<span key={i} className="dg-sp-tick dg-sp-tick-muted" />
					))}
				</div>
				<div className="dg-sp-fill" style={{ height: `${pct}%` }} aria-hidden="true">
					<div className="dg-sp-ticks">
						{ticks.map((i) => (
							<span key={i} className="dg-sp-tick dg-sp-tick-solid" />
						))}
					</div>
				</div>
				{showLabel && (
					<div className="dg-sp-label" data-side={labelSide} style={{ top: `${pct}%` }}>
						<span className="dg-sp-dash" aria-hidden="true" />
						<span>{rounded}</span>
					</div>
				)}
			</div>
		</div>
	);
}
