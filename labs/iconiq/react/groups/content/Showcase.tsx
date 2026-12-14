import { Button } from "@valar/react-ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@valar/react-ui/card";
import {
	Carousel,
	type CarouselAPI,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@valar/react-ui/carousel";
import { type CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
	type CarouselSlide,
	distributeIntoColumns,
	getInitials,
	isReducedMotion,
	type LogoEntry,
	type TestimonialEntry,
} from "../../../groups/content/data";

export interface IconiqCardProps {
	imageSrc: string;
	imageAlt: string;
	inset?: boolean;
	interactive?: boolean;
	title: string;
	description: string;
	body: string;
	meta: string;
	badge: string;
	actionLabel: string;
	onHoverChange?: (hovering: boolean) => void;
	onAction?: () => void;
}

export function IconiqCard({
	imageSrc,
	imageAlt,
	inset = true,
	interactive = true,
	title,
	description,
	body,
	meta,
	badge,
	actionLabel,
	onHoverChange,
	onAction,
}: IconiqCardProps) {
	return (
		<Card
			className="vc-card"
			data-interactive={interactive}
			onMouseEnter={() => interactive && onHoverChange?.(true)}
			onMouseLeave={() => interactive && onHoverChange?.(false)}
		>
			<div className="vc-card-media" data-inset={inset}>
				<div className="vc-card-media-frame">
					<img alt={imageAlt} src={imageSrc} />
				</div>
			</div>
			<CardHeader className="vc-card-header">
				<CardTitle className="vc-card-title">{title}</CardTitle>
				<CardDescription className="vc-card-desc">{description}</CardDescription>
				<CardAction className="vc-card-action">
					<Button onClick={onAction} size="sm" variant="outline">
						{actionLabel}
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="vc-card-body">{body}</CardContent>
			<CardFooter className="vc-card-footer">
				<span>{meta}</span>
				<span>{badge}</span>
			</CardFooter>
		</Card>
	);
}

export interface IconiqCarouselProps {
	slides: CarouselSlide[];
	loop?: boolean;
	autoplayMs?: number;
	onSelect?: (index: number) => void;
}

export function IconiqCarousel({
	slides,
	loop = false,
	autoplayMs = 0,
	onSelect,
}: IconiqCarouselProps) {
	const [api, setApi] = useState<CarouselAPI>();
	const [index, setIndex] = useState(0);
	const indexRef = useRef(0);
	const pausedUntil = useRef(0);

	const opts = useMemo(
		() => ({
			loop,
			duration: isReducedMotion() ? 0 : 25,
		}),
		[loop],
	);

	const markManual = useCallback(() => {
		if (autoplayMs > 0) {
			pausedUntil.current = Date.now() + autoplayMs * 2;
		}
	}, [autoplayMs]);

	useEffect(() => {
		if (!api) return;
		const sync = () => {
			const next = api.selectedScrollSnap();
			if (next !== indexRef.current) {
				indexRef.current = next;
				setIndex(next);
				onSelect?.(next);
			}
		};
		api.on("select", sync);
		api.on("reInit", sync);
		api.on("pointerDown", markManual);
		return () => {
			api.off("select", sync);
			api.off("reInit", sync);
			api.off("pointerDown", markManual);
		};
	}, [api, markManual, onSelect]);

	useEffect(() => {
		if (!api || !autoplayMs || slides.length <= 1 || isReducedMotion()) return;
		const id = window.setInterval(() => {
			if (document.hidden || Date.now() < pausedUntil.current) return;
			api.scrollNext(isReducedMotion());
		}, autoplayMs);
		return () => window.clearInterval(id);
	}, [api, autoplayMs, slides.length]);

	function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
		const target = event.target as HTMLElement | null;
		if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
		if (target?.closest('[data-slot="carousel-previous"], [data-slot="carousel-next"]')) {
			if (event.key === "ArrowLeft" || event.key === "ArrowRight") markManual();
			return;
		}
		const rtl = document.documentElement.dir === "rtl";
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			markManual();
			if (rtl) api?.scrollNext(isReducedMotion());
			else api?.scrollPrev(isReducedMotion());
		} else if (event.key === "ArrowRight") {
			event.preventDefault();
			markManual();
			if (rtl) api?.scrollPrev(isReducedMotion());
			else api?.scrollNext(isReducedMotion());
		}
	}

	return (
		<Carousel
			aria-label="内容轮播"
			className="vc-car vc-focus"
			onKeyDown={handleKeyDown}
			opts={opts}
			setApi={setApi}
			tabIndex={0}
		>
			<div aria-atomic="true" aria-live="polite" className="vc-sr-only">
				{`第 ${index + 1} 张，共 ${slides.length} 张`}
			</div>
			<div className="vc-car-frame">
				<CarouselContent>
					{slides.map((slide, i) => (
						<CarouselItem key={slide.id}>
							<div aria-hidden={i !== index} className="vc-car-slide">
								<span className="vc-car-kicker" style={{ color: slide.accent }}>
									{slide.kicker}
								</span>
								<h3 className="vc-car-title">{slide.title}</h3>
								<p className="vc-car-caption">{slide.caption}</p>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
			</div>
			<div className="vc-car-controls">
				<div className="vc-car-dots">
					{slides.map((slide, i) => (
						<button
							aria-current={i === index ? "true" : undefined}
							aria-label={`跳至第 ${i + 1} 张`}
							className="vc-car-dot vc-focus"
							key={slide.id}
							onClick={() => {
								markManual();
								api?.scrollTo(i, isReducedMotion());
							}}
							type="button"
						/>
					))}
				</div>
				<div className="vc-car-nav">
					<CarouselPrevious
						aria-label="上一张"
						className="vc-focus"
						onClick={markManual}
					/>
					<CarouselNext
						aria-label="下一张"
						className="vc-focus"
						onClick={markManual}
					/>
				</div>
			</div>
		</Carousel>
	);
}

export interface IconiqInfiniteRibbonProps {
	items: string[];
	duration?: number;
	reverse?: boolean;
	fadeEdges?: boolean;
	variant?: "default" | "brand" | "warning";
	pauseOnHover?: boolean;
	onPauseChange?: (paused: boolean) => void;
}

export function IconiqInfiniteRibbon({
	items,
	duration = 12,
	reverse = false,
	fadeEdges = false,
	variant = "default",
	pauseOnHover = true,
	onPauseChange,
}: IconiqInfiniteRibbonProps) {
	const [manualPaused, setManualPaused] = useState(false);
	const [hiddenPaused, setHiddenPaused] = useState(false);
	const reduced = isReducedMotion();

	useEffect(() => {
		const onVis = () => setHiddenPaused(document.hidden);
		onVis();
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	}, []);

	function togglePause() {
		const next = !manualPaused;
		setManualPaused(next);
		onPauseChange?.(next);
	}

	const paused = manualPaused || hiddenPaused || reduced;

	return (
		<div className="vc-stage">
			<div
				aria-label={items.join("，")}
				className="vc-ribbon vc-focus"
				data-pause-hover={pauseOnHover}
				data-variant={variant}
				role="region"
				tabIndex={0}
			>
				{reduced ? (
					<div className="vc-ribbon-static">
						{items.map((item) => (
							<span key={item}>{item}</span>
						))}
					</div>
				) : (
					<div className="vc-ribbon-viewport" data-fade={fadeEdges}>
						<div
							className="vc-ribbon-track"
							data-direction={reverse ? "reverse" : "forward"}
							data-paused={paused}
							style={{ "--vc-ribbon-duration": `${duration}s` } as CSSProperties}
						>
							{[0, 1].map((half) => (
								<div aria-hidden={half === 1 || undefined} className="vc-ribbon-half" key={half}>
									{[0, 1].map((rep) => (
										<span className="vc-ribbon-seg" key={rep}>
											{items.map((text, idx) => (
												<span key={text}>
													{idx > 0 ? <span className="vc-ribbon-sep">·</span> : null}
													{text}
												</span>
											))}
										</span>
									))}
								</div>
							))}
						</div>
					</div>
				)}
			</div>
			<div className="vc-ribbon-bar">
				<span className="vc-ribbon-status">
					{reduced ? "已开启减动（静态展示）" : manualPaused ? "已暂停滚动" : "连续滚动中"}
				</span>
				<Button disabled={reduced} onClick={togglePause} size="sm" variant="outline">
					{manualPaused ? "恢复滚动" : "暂停滚动"}
				</Button>
			</div>
		</div>
	);
}

export interface IconiqLogosCarouselProps {
	logos: LogoEntry[];
	columnCount?: number;
	direction?: "ltr" | "rtl";
	intervalMs?: number;
	onCycle?: (step: number) => void;
}

export function IconiqLogosCarousel({
	logos,
	columnCount = 3,
	direction = "ltr",
	intervalMs = 1600,
	onCycle,
}: IconiqLogosCarouselProps) {
	const columns = useMemo(() => distributeIntoColumns(logos, columnCount), [logos, columnCount]);
	const [step, setStep] = useState(0);
	const [inView, setInView] = useState(true);
	const gridRef = useRef<HTMLDivElement>(null);
	const reduced = isReducedMotion();

	useEffect(() => {
		const el = gridRef.current;
		if (!el || typeof IntersectionObserver === "undefined") return;
		const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (reduced || !inView) return;
		const id = window.setInterval(() => {
			if (document.hidden) return;
			setStep((s) => s + 1);
		}, intervalMs);
		return () => window.clearInterval(id);
	}, [inView, intervalMs, reduced]);

	function handleNext() {
		setStep((s) => {
			const next = s + 1;
			onCycle?.(next);
			return next;
		});
	}

	return (
		<div className="vc-logos-wrap">
			<div
				className="vc-logos-grid"
				ref={gridRef}
				style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
			>
				{columns.map((col, colIdx) => {
					const active = col[step % col.length];
					const delayMs = reduced
						? 0
						: (direction === "rtl" ? columns.length - 1 - colIdx : colIdx) * 125;
					return (
						<div className="vc-logos-col" key={colIdx}>
							<div aria-hidden="true" className="vc-logos-spacer">
								<span className="vc-logo-chip">
									<span className="vc-logo-mark">{col[0]?.mark}</span>
									<span>{col[0]?.name}</span>
								</span>
							</div>
							<div
								className="vc-logos-slot"
								key={`${colIdx}-${step}`}
								style={{ "--vc-logo-delay": `${delayMs}ms` } as CSSProperties}
							>
								<span className="vc-logo-chip">
									<span className="vc-logo-mark">{active.mark}</span>
									<span>{active.name}</span>
								</span>
							</div>
						</div>
					);
				})}
			</div>
			<div className="vc-ribbon-bar">
				<span className="vc-ribbon-status">
					{reduced ? "减动模式（点击手动轮换）" : `第 ${step + 1} 轮 · ${columns.length} 列`}
				</span>
				<Button onClick={handleNext} size="sm" variant="outline">
					下一组
				</Button>
			</div>
		</div>
	);
}

export interface IconiqTestimonialsProps {
	items: TestimonialEntry[];
	blur?: number;
	dimOpacity?: number;
	onActiveChange?: (index: number | null) => void;
}

export function IconiqTestimonials({
	items,
	blur = 4,
	dimOpacity = 0.25,
	onActiveChange,
}: IconiqTestimonialsProps) {
	return (
		<p
			className="vc-wall"
			style={
				{
					"--vc-test-blur": `${blur}px`,
					"--vc-test-dim": String(dimOpacity),
				} as CSSProperties
			}
		>
			{items.map((item, i) => (
				<span
					className="vc-quote vc-focus"
					data-tone={i % 2 === 0 ? "strong" : "muted"}
					key={item.id}
					onBlur={() => onActiveChange?.(null)}
					onFocus={() => onActiveChange?.(i)}
					onMouseEnter={() => onActiveChange?.(i)}
					onMouseLeave={() => onActiveChange?.(null)}
					tabIndex={0}
				>
					{item.avatar ? (
						<img alt="" className="vc-avatar-img" src={item.avatar} />
					) : (
						<span aria-hidden="true" className="vc-avatar-fallback">
							{getInitials(item.name)}
						</span>
					)}
					{item.quote}
					<span className="vc-attrib-anchor">
						<span className="vc-attrib">
							<span className="vc-attrib-name">{item.name}</span>
							<span className="vc-attrib-title">{item.title}</span>
						</span>
					</span>{" "}
				</span>
			))}
		</p>
	);
}
