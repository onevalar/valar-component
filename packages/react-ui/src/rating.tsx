"use client";
import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { ratingKey, score, watchReset } from "./rating-utils.ts";
const STAR_POINTS =
	"9 1.75 11.24 6.289 16.25 7.017 12.625 10.551 13.481 15.54 9 13.185 4.519 15.54 5.375 10.551 1.75 7.017 6.76 6.289 9 1.75";

export interface RatingProps {
	value?: number;
	defaultValue?: number;
	max?: number;
	readOnly?: boolean;
	disabled?: boolean;
	label?: string;
	name?: string;
	onValueChange?: (value: number) => void;
}

export function Rating({
	value,
	defaultValue = 0,
	max: limit = 5,
	readOnly = false,
	disabled = false,
	label = "Rating",
	name,
	onValueChange,
}: RatingProps) {
	const isControlled = value !== undefined;
	const [internal, setInternal] = useState(defaultValue);
	const [hoverValue, setHoverValue] = useState<number | null>(null);
	const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const max = score(limit, 100) || 1;
	const current = score(value ?? internal, max);
	const initial = useRef(value ?? defaultValue).current;
	useEffect(
		() =>
			watchReset(btnRefs.current[0], () => {
				setHoverValue(null);
				if (!isControlled) setInternal(initial);
				else if (value !== initial) onValueChange?.(initial);
			}),
		[value, initial, isControlled, onValueChange]
	);

	function update(next: number) {
		if (readOnly || disabled) return;
		setHoverValue(null);
		if (next === current) return;
		if (!isControlled) setInternal(next);
		onValueChange?.(next);
	}

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, star: number) => {
		const next = ratingKey(event, star, max);
		if (next === undefined) return;
		event.preventDefault();
		btnRefs.current[next === 0 ? 0 : next - 1]?.focus();
		update(next);
	};

	const preview = readOnly || disabled ? current : (hoverValue ?? current);

	return (
		<div
			className="inline-flex flex-wrap text-foreground aria-disabled:opacity-50"
			data-slot="rating"
			role="radiogroup"
			aria-label={`${label}: ${current} / ${max}`}
			aria-disabled={disabled}
			aria-readonly={readOnly || undefined}
			data-readonly={readOnly ? "true" : undefined}
			onMouseLeave={() => setHoverValue(null)}
		>
			{Array.from({ length: max }, (_, index) => {
				const star = index + 1;
				const isActive = index < preview;
				const isChecked = current === star;
				const tabIndex = readOnly ? -1 : isChecked || (current === 0 && index === 0) ? 0 : -1;
				return (
					<button
						key={star}
						ref={(el) => {
							btnRefs.current[index] = el;
						}}
						type="button"
						role="radio"
						aria-checked={isChecked}
						aria-label={`${star} / ${max}`}
						data-active={isActive ? "true" : "false"}
						disabled={readOnly || disabled}
						tabIndex={tabIndex}
						className="group grid size-7 place-items-center rounded-md outline-none focus-visible:bg-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground"
						onClick={() => update(isChecked ? 0 : star)}
						onMouseEnter={() => {
							if (!readOnly && !disabled) setHoverValue(star);
						}}
						onFocus={() => setHoverValue(null)}
						onKeyDown={(event) => handleKeyDown(event, star)}
					>
						<span>
							<svg
								className="size-5 stroke-current fill-none group-data-[active=true]:fill-current"
								viewBox="0 0 18 18"
								aria-hidden="true"
							>
								<polygon points={STAR_POINTS} />
							</svg>
						</span>
					</button>
				);
			})}
			{name ? <input type="hidden" name={name} value={current} disabled={disabled} /> : null}
		</div>
	);
}
