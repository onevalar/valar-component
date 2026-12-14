import { Badge } from "@valar/react-ui/badge";
import {
	Trace,
	TraceCollapsible,
	TraceCollapsibleContent,
	TraceCollapsibleTrigger,
	TraceDescription,
	TraceLine,
	TraceTitle,
} from "@valar/react-ui/trace";
import { useEffect, useRef, useState } from "react";
import type { ReasoningStepItem } from "../../../groups/chat/chat-data";

export interface ReasoningStepsProps {
	title?: string;
	steps: ReasoningStepItem[];
	duration?: number;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
}

function StepDetails({ summary, lines }: { summary: string; lines: string[] }) {
	const [open, setOpen] = useState(false);
	return (
		<TraceCollapsible open={open} onOpenChange={setOpen}>
			<TraceCollapsibleTrigger className="vchat-rs-detail-btn">
				<span>{summary}</span>
			</TraceCollapsibleTrigger>
			<TraceCollapsibleContent className="vchat-rs-detail-panel">
				<div className="vchat-rs-detail-lines">
					{lines.map((line) => (
						<span key={line}>{line}</span>
					))}
				</div>
			</TraceCollapsibleContent>
		</TraceCollapsible>
	);
}

export function ReasoningSteps({
	title = "Reasoning",
	steps,
	duration,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
}: ReasoningStepsProps) {
	const isControlled = openProp !== undefined;
	const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
	const open = isControlled ? openProp : uncontrolledOpen;

	const visibleSteps = steps.filter((s) => s.status !== "pending");
	const activeStep = visibleSteps.find((s) => s.status === "active");
	const hasActive = activeStep !== undefined;

	const startRef = useRef<number | null>(null);
	const [elapsed, setElapsed] = useState(0);

	useEffect(() => {
		if (duration !== undefined || !hasActive) return;
		if (startRef.current === null) startRef.current = Date.now();
		const start = startRef.current;
		const tick = () => setElapsed(Math.round((Date.now() - start) / 1000));
		tick();
		const timer = window.setInterval(tick, 1000);
		return () => window.clearInterval(timer);
	}, [duration, hasActive]);

	const shownDuration = duration ?? elapsed;

	const handleOpenChange = (next: boolean) => {
		if (!isControlled) setUncontrolledOpen(next);
		onOpenChange?.(next);
	};

	return (
		<Trace className="vchat-rs" data-open={open}>
			<TraceCollapsible open={open} onOpenChange={handleOpenChange}>
				<TraceCollapsibleTrigger className="vchat-rs-trigger">
					<span className="vchat-rs-trigger-body">
						<TraceLine status={hasActive ? "running" : undefined} className="vchat-rs-title-row">
							<TraceTitle className="vchat-rs-title">{title}</TraceTitle>
							{shownDuration > 0 ? (
								<TraceDescription className="vchat-rs-duration">{shownDuration}s</TraceDescription>
							) : null}
						</TraceLine>
						{!open && activeStep ? (
							<span key={activeStep.id} className="vchat-rs-preview">
								{activeStep.label}
							</span>
						) : null}
					</span>
				</TraceCollapsibleTrigger>

				<TraceCollapsibleContent className="vchat-rs-panel">
					<ul className="vchat-rs-list">
						{visibleSteps.map((step) => (
							<li key={step.id} className="vchat-rs-item">
								<div className="vchat-rs-rail">
									<div className="vchat-rs-glyph">
										{step.status === "done" ? (
											<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
												<path d="M20 6 9 17l-5-5" />
											</svg>
										) : (
											<span className="vchat-rs-dot" />
										)}
									</div>
									<span className="vchat-rs-connector" data-done={step.status === "done"} aria-hidden="true" />
								</div>
								<div className="vchat-rs-step-body">
									<p className="vchat-rs-step-label" data-active={step.status === "active"}>
										{step.label}
									</p>
									{step.description ? <p className="vchat-rs-step-desc">{step.description}</p> : null}
									{step.details ? (
										<StepDetails summary={step.details.summary} lines={step.details.lines} />
									) : null}
									{step.sources?.length ? (
										<div className="vchat-rs-sources">
											{step.sources.map((src) =>
												src.href ? (
													<Badge
														key={src.label}
														variant="outline"
														className="vchat-rs-source"
														href={src.href}
														target="_blank"
														rel="noreferrer noopener"
													>
														{src.label}
													</Badge>
												) : (
													<Badge key={src.label} variant="outline" className="vchat-rs-source">
														{src.label}
													</Badge>
												),
											)}
										</div>
									) : null}
									{step.image ? (
										<figure className="vchat-rs-figure">
											<img src={step.image.src} alt={step.image.alt} width={220} height={84} />
											<figcaption>{step.image.caption}</figcaption>
										</figure>
									) : null}
								</div>
							</li>
						))}
					</ul>
				</TraceCollapsibleContent>
			</TraceCollapsible>
		</Trace>
	);
}
