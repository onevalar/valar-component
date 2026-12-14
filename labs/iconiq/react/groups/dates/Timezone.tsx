import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion, subscribeReducedMotion } from "../../../groups/dates/calendar-core";
import {
	buildTimeLabelCells,
	formatTimezoneTime,
	resolveTimezone,
	resolveTimezoneAriaLive,
	shouldDigitRollUp,
	subscribeClock,
	toTimezoneDateTime,
	type TimezoneAriaLive,
	type TimezoneFormat,
	type TimezoneZoneName,
} from "../../../groups/dates/timezone-core";

export interface TimezoneProps {
	zone: string;
	format?: TimezoneFormat;
	showAbbreviation?: boolean;
	showZoneLabel?: boolean;
	zoneName?: TimezoneZoneName;
	live?: boolean;
	locale?: string;
	fallback?: ReactNode;
	onError?: (zone: string) => void;
	animate?: boolean;
	ariaLive?: TimezoneAriaLive;
	className?: string;
}

function RollingDigit({ char, animate }: { char: string; animate: boolean }) {
	const prevRef = useRef(char);
	const [roll, setRoll] = useState<{ prev: string; dir: "up" | "down"; seq: number } | null>(null);

	useEffect(() => {
		const prev = prevRef.current;
		prevRef.current = char;
		if (!animate || prev === char) return;
		const dir = shouldDigitRollUp(prev, char) ? "up" : "down";
		setRoll((cur) => ({ prev, dir, seq: (cur?.seq ?? 0) + 1 }));
	}, [animate, char]);

	if (!animate) return <span>{char}</span>;

	return (
		<span className="dates-tz-digit" aria-hidden="true">
			{roll ? (
				<span
					key={`out-${roll.seq}`}
					className="dates-tz-digit-out"
					data-dir={roll.dir}
					onAnimationEnd={() => setRoll((cur) => (cur?.seq === roll.seq ? null : cur))}
				>
					{roll.prev}
				</span>
			) : null}
			<span
				key={roll ? `in-${roll.seq}` : "init"}
				className={roll ? "dates-tz-digit-in" : undefined}
				data-dir={roll?.dir}
			>
				{char}
			</span>
		</span>
	);
}

export function Timezone({
	zone,
	format = "12h",
	showAbbreviation,
	showZoneLabel,
	zoneName = "abbreviation",
	live = false,
	locale = "en-US",
	fallback,
	onError,
	animate: animateProp = true,
	ariaLive,
	className,
}: TimezoneProps) {
	const resolvedZone = useMemo(() => resolveTimezone(zone), [zone]);
	const [now, setNow] = useState<Date>(() => new Date());
	const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());
	const onErrorRef = useRef(onError);
	onErrorRef.current = onError;

	useEffect(() => subscribeReducedMotion(setReducedMotion), []);

	useEffect(() => {
		if (!resolvedZone) {
			onErrorRef.current?.(zone);
			return;
		}
		return subscribeClock(live, setNow);
	}, [live, resolvedZone, zone]);

	if (!resolvedZone) {
		return (
			<output className={className ? `dates-tz-error ${className}` : "dates-tz-error"} title={zone}>
				{fallback ?? `Unknown timezone: ${zone}`}
			</output>
		);
	}

	const showLabel = showZoneLabel ?? showAbbreviation ?? true;
	const animate = animateProp && !reducedMotion;
	const resolvedAriaLive = resolveTimezoneAriaLive(ariaLive, live);
	const clockKey = `${resolvedZone}-${format}-${showLabel ? zoneName : "plain"}-${live ? "live" : "minute"}`;
	const label = formatTimezoneTime({
		date: now,
		locale,
		timeZone: resolvedZone,
		format,
		showZoneLabel: showLabel,
		zoneName,
		live,
	});
	const dateTime = toTimezoneDateTime(now, resolvedZone);
	const cells = buildTimeLabelCells(label);

	return (
		<time
			className={className ? `dates-tz-clock ${className}` : "dates-tz-clock"}
			dateTime={dateTime}
			title={`${zone} (${resolvedZone})`}
		>
			<span className="dates-lab-sr" aria-live={resolvedAriaLive}>
				{label}
			</span>
			{animate ? (
				<span
					key={clockKey}
					aria-hidden="true"
					style={{ display: "inline-flex", alignItems: "baseline" }}
				>
					{cells.map((cell) => {
						if (cell.kind === "digit") {
							return <RollingDigit key={cell.key} char={cell.char} animate={animate} />;
						}
						if (cell.kind === "colon") {
							return (
								<span key={cell.key} className="dates-tz-colon" data-live={live || undefined} aria-hidden="true">
									{cell.char}
								</span>
							);
						}
						if (cell.kind === "space") {
							return <span key={cell.key}>&nbsp;</span>;
						}
						return (
							<span key={`${cell.key}-${cell.char}`} className="dates-tz-glyph">
								{cell.char}
							</span>
						);
					})}
				</span>
			) : (
				<span aria-hidden="true">{label}</span>
			)}
		</time>
	);
}
