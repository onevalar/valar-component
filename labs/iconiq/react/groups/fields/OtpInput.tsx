import { useId, useState } from "react";
import {
	InputOTP as ValarInputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
	REGEXP_ONLY_DIGITS,
} from "@valar/react-ui/input-otp";
import { Label as ValarLabel } from "@valar/react-ui/label";
import { sanitizeOtpDigits } from "../../../groups/fields/data";

export interface OtpInputProps {
	length?: number;
	separatorAfter?: number;
	value?: string;
	defaultValue?: string;
	mask?: boolean;
	invalid?: boolean;
	disabled?: boolean;
	label?: string;
	description?: string;
	errorMessage?: string;
	onValueChange?: (value: string) => void;
	onValueComplete?: (value: string) => void;
}

export function OtpInput({
	length = 6,
	separatorAfter = 3,
	value: controlledValue,
	defaultValue = "",
	mask = false,
	invalid = false,
	disabled = false,
	label = "安全验证码",
	description = "输入或粘贴 6 位数字",
	errorMessage,
	onValueChange,
	onValueComplete,
}: OtpInputProps) {
	const id = useId();
	const errId = `${id}-err`;
	const descId = `${id}-desc`;
	const [uncontrolled, setUncontrolled] = useState(sanitizeOtpDigits(defaultValue, length));
	const value = sanitizeOtpDigits(controlledValue ?? uncontrolled, length);
	const showInvalid = invalid || Boolean(errorMessage);
	const describedBy = errorMessage ? errId : description ? descId : undefined;

	const firstGroup = Array.from({ length: Math.min(separatorAfter, length) }, (_, i) => i);
	const secondGroup = Array.from(
		{ length: Math.max(0, length - separatorAfter) },
		(_, i) => i + separatorAfter
	);

	return (
		<div className="vlf-stage" style={{ alignItems: "center" }}>
			{label ? (
				<ValarLabel className="vlf-label" htmlFor={id}>
					{label}
				</ValarLabel>
			) : null}
			<ValarInputOTP
				inputId={id}
				maxLength={length}
				pattern={REGEXP_ONLY_DIGITS}
				inputMode="numeric"
				autoComplete="one-time-code"
				pasteTransformer={(text) => sanitizeOtpDigits(text, length)}
				aria-label={label}
				aria-invalid={showInvalid || undefined}
				aria-describedby={describedBy}
				value={value}
				disabled={disabled}
				onValueChange={(next) => {
					const clean = sanitizeOtpDigits(next, length);
					if (controlledValue === undefined) setUncontrolled(clean);
					onValueChange?.(clean);
				}}
				onComplete={(next) => onValueComplete?.(sanitizeOtpDigits(next, length))}
			>
				<InputOTPGroup>
					{firstGroup.map((idx) => (
						<InputOTPSlot
							key={idx}
							index={idx}
							data-masked={mask ? "true" : undefined}
						>
							{mask && value[idx] ? "•" : value[idx] ?? ""}
						</InputOTPSlot>
					))}
				</InputOTPGroup>
				{secondGroup.length ? (
					<>
						<InputOTPSeparator>
							<span className="vlf-otp-sep" aria-hidden="true">
								<i />
								<i />
							</span>
						</InputOTPSeparator>
						<InputOTPGroup>
							{secondGroup.map((idx) => (
								<InputOTPSlot
									key={idx}
									index={idx}
									data-masked={mask ? "true" : undefined}
								>
									{mask && value[idx] ? "•" : value[idx] ?? ""}
								</InputOTPSlot>
							))}
						</InputOTPGroup>
					</>
				) : null}
			</ValarInputOTP>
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
