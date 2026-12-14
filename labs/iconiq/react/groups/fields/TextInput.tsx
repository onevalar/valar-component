import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Input as ValarInput } from "@valar/react-ui/input";
import { Label as ValarLabel } from "@valar/react-ui/label";
import { isReducedMotion } from "../../../groups/fields/data";

export interface TextInputProps {
	label?: string;
	description?: string;
	errorMessage?: string;
	invalid?: boolean;
	required?: boolean;
	disabled?: boolean;
	type?: "text" | "password";
	placeholder?: string;
	value?: string;
	defaultValue?: string;
	showClear?: boolean;
	showPasswordToggle?: boolean;
	startText?: string;
	onValueChange?: (value: string) => void;
}

export function TextInput({
	label,
	description,
	errorMessage,
	invalid = false,
	required = false,
	disabled = false,
	type = "text",
	placeholder,
	value: controlledValue,
	defaultValue = "",
	showClear = false,
	showPasswordToggle = false,
	startText,
	onValueChange,
}: TextInputProps) {
	const id = useId();
	const descId = `${id}-desc`;
	const errId = `${id}-err`;
	const inputRef = useRef<HTMLInputElement>(null);
	const measureRef = useRef<HTMLSpanElement>(null);

	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const value = controlledValue ?? uncontrolled;
	const [passwordVisible, setPasswordVisible] = useState(false);
	const [focused, setFocused] = useState(false);
	const [caretX, setCaretX] = useState(0);
	const [caretVisible, setCaretVisible] = useState(false);

	const resolvedType = type === "password" && passwordVisible ? "text" : type;
	const useSmoothCaret = !isReducedMotion() && resolvedType !== "password";
	const showInvalid = invalid || Boolean(errorMessage);

	const syncCaret = useCallback(() => {
		const el = inputRef.current;
		const span = measureRef.current;
		if (!el || !span || !useSmoothCaret) {
			setCaretVisible(false);
			return;
		}
		const start = el.selectionStart ?? 0;
		const end = el.selectionEnd ?? 0;
		if (start !== end) {
			setCaretVisible(false);
			return;
		}
		span.textContent = el.value.slice(0, start);
		const x = Math.max(0, Math.min(span.offsetWidth - el.scrollLeft, el.clientWidth - 2));
		setCaretX(x);
		setCaretVisible(true);
	}, [useSmoothCaret]);

	useEffect(() => {
		if (focused) syncCaret();
	}, [value, focused, syncCaret]);

	function updateValue(next: string) {
		if (controlledValue === undefined) setUncontrolled(next);
		onValueChange?.(next);
	}

	const describedBy =
		[description ? descId : "", errorMessage ? errId : ""].filter(Boolean).join(" ") || undefined;

	return (
		<div className="vlf-stage">
			{label ? (
				<ValarLabel className="vlf-label" htmlFor={id} required={required}>
					{label}
				</ValarLabel>
			) : null}
			<div
				className="vlf-shell"
				data-invalid={showInvalid ? "true" : undefined}
				data-disabled={disabled ? "true" : undefined}
			>
				{startText ? <span className="vlf-adorn">{startText}</span> : null}
				<div className="vlf-input-wrap">
					<span ref={measureRef} className="vlf-measure" aria-hidden="true" />
					<ValarInput
						ref={inputRef}
						id={id}
						type={resolvedType}
						className="vlf-input"
						data-smooth-caret={useSmoothCaret && focused && caretVisible ? "true" : undefined}
						placeholder={placeholder}
						disabled={disabled}
						required={required}
						aria-invalid={showInvalid || undefined}
						aria-describedby={describedBy}
						value={value}
						onFocus={() => {
							setFocused(true);
							requestAnimationFrame(syncCaret);
						}}
						onBlur={() => {
							setFocused(false);
							setCaretVisible(false);
						}}
						onChange={(e) => {
							updateValue(e.target.value);
							requestAnimationFrame(syncCaret);
						}}
						onKeyUp={syncCaret}
						onClick={syncCaret}
						onSelect={syncCaret}
						onScroll={syncCaret}
					/>
					{useSmoothCaret && focused && caretVisible ? (
						<span
							className="vlf-caret"
							aria-hidden="true"
							style={{ transform: `translateX(${caretX}px)` }}
						/>
					) : null}
				</div>
				{showClear && value && !disabled ? (
					<button
						type="button"
						className="vlf-icon-btn"
						aria-label="清空内容"
						onMouseDown={(e) => e.preventDefault()}
						onClick={() => {
							updateValue("");
							inputRef.current?.focus();
						}}
					>
						×
					</button>
				) : null}
				{showPasswordToggle && type === "password" && !disabled ? (
					<button
						type="button"
						className="vlf-icon-btn"
						aria-label={passwordVisible ? "隐藏密码" : "显示密码"}
						aria-pressed={passwordVisible}
						onMouseDown={(e) => e.preventDefault()}
						onClick={() => setPasswordVisible((v) => !v)}
					>
						{passwordVisible ? "隐" : "显"}
					</button>
				) : null}
			</div>
			{description ? (
				<p id={descId} className="vlf-desc">
					{description}
				</p>
			) : null}
			{errorMessage ? (
				<p id={errId} className="vlf-err" role="alert">
					{errorMessage}
				</p>
			) : null}
		</div>
	);
}
