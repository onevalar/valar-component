import { Button } from "@valar/react-ui/button";
import { Card } from "@valar/react-ui/card";
import { useState } from "react";
import { type ChecklistStep, clampFraction } from "../../../groups/workflow/data";

export type SetupChecklistProps = {
	title: string;
	description?: string;
	steps: ChecklistStep[];
	completedIds?: string[];
	defaultCompletedIds?: string[];
	progressLabel?: string;
	actionLabel?: string;
	onCompletedChange?: (ids: string[]) => void;
	onItemToggle?: (id: string, completed: boolean) => void;
	onAction?: () => void;
};

function StepIcon({ kind }: { kind: ChecklistStep["icon"] }) {
	if (kind === "workspace")
		return (
			<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
			</svg>
		);
	if (kind === "invite")
		return (
			<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
				<circle cx="9" cy="7" r="4" />
				<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
				<path d="M16 3.13a4 4 0 0 1 0 7.75" />
			</svg>
		);
	return (
		<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
			<path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
		</svg>
	);
}

const PIE_R = 4.5;
const PIE_C = 2 * Math.PI * PIE_R;

export function SetupChecklist({
	title,
	description,
	steps,
	completedIds,
	defaultCompletedIds = [],
	progressLabel = "完成进度",
	actionLabel = "继续配置",
	onCompletedChange,
	onItemToggle,
	onAction,
}: SetupChecklistProps) {
	const isControlled = completedIds !== undefined;
	const [internal, setInternal] = useState<string[]>(defaultCompletedIds);
	const completed = isControlled ? completedIds : internal;

	const toggle = (id: string) => {
		const isDone = completed.includes(id);
		const next = isDone ? completed.filter((v) => v !== id) : [...completed, id];
		if (!isControlled) setInternal(next);
		onCompletedChange?.(next);
		onItemToggle?.(id, !isDone);
	};

	const doneCount = steps.filter((s) => completed.includes(s.id)).length;
	const fraction = steps.length > 0 ? clampFraction(doneCount / steps.length) : 0;
	const percent = Math.round(fraction * 100);
	const dashOffset = fraction >= 1 ? 0 : PIE_C * (1 - fraction);

	return (
		<Card size="sm" className="wf-card" role="region" aria-label={title}>
			<div>
				<h2 className="wf-title">{title}</h2>
				{description ? <p className="wf-desc">{description}</p> : null}
			</div>

			<ul className="wf-cl-list">
				{steps.map((step) => {
					const done = completed.includes(step.id);
					return (
						<li key={step.id}>
							<button
								type="button"
								className="wf-cl-item wf-focusable"
								aria-pressed={done}
								onClick={() => toggle(step.id)}
							>
								<span className="wf-icon-tile" aria-hidden="true">
									<StepIcon kind={step.icon} />
								</span>
								<span style={{ minWidth: 0, flex: 1 }}>
									<span className="wf-cl-title">{step.title}</span>
									<span className="wf-cl-sub">{step.description}</span>
								</span>
								{done ? (
									<span className="wf-cl-check" aria-hidden="true">
										<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
											<path d="M4.5 12.5l5 5L19.5 6.5" />
										</svg>
									</span>
								) : null}
							</button>
						</li>
					);
				})}
			</ul>

			<div className="wf-cl-footer">
				<div className="wf-cl-progress-pill" role="status" aria-live="polite">
					<span>
						{progressLabel}: <span className="wf-cl-pct">{percent}%</span>
					</span>
					<svg className="wf-cl-pie" aria-hidden="true" viewBox="0 0 20 20">
						<circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
						<circle
							className="wf-cl-pie-fill"
							cx="10"
							cy="10"
							r={PIE_R}
							fill="none"
							stroke="currentColor"
							strokeWidth={PIE_R * 2}
							strokeDasharray={PIE_C}
							strokeDashoffset={dashOffset}
						/>
					</svg>
				</div>
				{onAction ? (
					<Button size="sm" onClick={onAction}>
						{actionLabel}
					</Button>
				) : null}
			</div>
		</Card>
	);
}
