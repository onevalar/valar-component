import { Button } from "@valar/react-ui/button";
import { Kbd, KbdGroup } from "@valar/react-ui/kbd";
import { Spinner } from "@valar/react-ui/spinner";
import { Textarea } from "@valar/react-ui/textarea";
import { isComposing } from "../../../keyboard";
import { useCallback, useEffect, useRef, useState } from "react";

export type FeedbackFormProps = {
	label?: string;
	placeholder?: string;
	onSubmit?: (value: string) => void | Promise<void>;
};

export function FeedbackForm({
	label = "Valar UI",
	placeholder,
	onSubmit,
}: FeedbackFormProps) {
	const [open, setOpen] = useState(false);
	const [value, setValue] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [errorMsg, setErrorMsg] = useState<string | null>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const mountedRef = useRef(true);
	const pendingFocusRef = useRef<"textarea" | "trigger" | null>(null);

	const hasValue = value.trim() !== "";

	const focusTextarea = useCallback(() => {
		containerRef.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
	}, []);

	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
		};
	}, []);

	useEffect(() => {
		const target = pendingFocusRef.current;
		if (!target) return;
		if (target === "textarea" && open && !submitting) {
			pendingFocusRef.current = null;
			focusTextarea();
		} else if (target === "trigger" && !open) {
			pendingFocusRef.current = null;
			triggerRef.current?.focus();
		}
	}, [focusTextarea, open, submitting, errorMsg]);

	const close = useCallback(
		(restoreFocus: boolean) => {
			if (submitting) return;
			if (restoreFocus) pendingFocusRef.current = "trigger";
			setOpen(false);
		},
		[submitting],
	);

	const submit = useCallback(async () => {
		if (submitting || !hasValue) return;
		setSubmitting(true);
		setErrorMsg(null);
		try {
			await onSubmit?.(value.trim());
			if (!mountedRef.current) return;
			pendingFocusRef.current = "trigger";
			setOpen(false);
			setValue("");
			setSubmitting(false);
		} catch (err) {
			if (!mountedRef.current) return;
			pendingFocusRef.current = "textarea";
			setErrorMsg(err instanceof Error ? err.message : "提交失败，请重试");
			setSubmitting(false);
		}
	}, [hasValue, onSubmit, submitting, value]);

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!containerRef.current?.contains(event.target as Node)) close(false);
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape" && !isComposing(event)) {
				event.preventDefault();
				close(true);
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open, close]);

	useEffect(() => {
		if (!open) return;
		focusTextarea();
	}, [focusTextarea, open]);

	return (
		<div className="wf-center">
			<div
				ref={containerRef}
				className="wf-fb-box"
				data-slot="feedback-form"
				data-open={open ? "true" : "false"}
			>
				{open ? (
					<div className="wf-fb-panel" role="dialog" aria-label="Feedback">
						<div className="wf-fb-head">
							<span className="wf-fb-dot" aria-hidden="true" />
							<span>Feedback</span>
						</div>
						<Textarea
							className="wf-fb-textarea"
							aria-label="Feedback message"
							aria-invalid={errorMsg ? "true" : undefined}
							placeholder={placeholder}
							disabled={submitting}
							value={value}
							onChange={(e) => setValue(e.target.value)}
							onKeyDown={(e) => {
								if (isComposing(e.nativeEvent)) return;
								if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
									e.preventDefault();
									submit();
								}
							}}
						/>
						{errorMsg ? (
							<p className="wf-fb-err" role="alert">
								{errorMsg}
							</p>
						) : null}
						<div className="wf-fb-foot">
							<span className="wf-fb-shortcut">
								<KbdGroup>
									<Kbd appearance="compact">⌘</Kbd>
									<Kbd appearance="compact">Enter</Kbd>
								</KbdGroup>
								<span>发送</span>
							</span>
							<Button
								size="xs"
								disabled={submitting || !hasValue}
								aria-label={submitting ? "Sending feedback" : "Send feedback"}
								onClick={submit}
							>
								{submitting ? (
									<Spinner className="size-3" role={undefined} aria-label={undefined} aria-hidden="true" />
								) : (
									<svg
										aria-hidden="true"
										width="12"
										height="12"
										viewBox="0 0 14 14"
										fill="none"
										stroke="currentColor"
										strokeWidth="1.75"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<path d="M7 12V2M7 2L2.5 6.5M7 2L11.5 6.5" />
									</svg>
								)}
								{submitting ? "Sending" : "Send"}
							</Button>
						</div>
					</div>
				) : (
					<button
						ref={triggerRef}
						type="button"
						className="wf-fb-trigger wf-focusable"
						aria-expanded={false}
						data-slot="feedback-form-trigger"
						onClick={() => setOpen(true)}
					>
						<span className="wf-fb-dot" aria-hidden="true" />
						<span className="wf-fb-brand">{label}</span>
						<span className="wf-fb-sep" aria-hidden="true" />
						<span className="wf-fb-muted">Feedback</span>
					</button>
				)}
			</div>
		</div>
	);
}
