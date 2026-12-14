"use client";
import * as React from "react";
import { Input } from "./input.tsx";
import {
	matches,
	watchReset,
	navigate,
	listClass,
	optionClass,
	type AutocompleteProps,
	type AutocompleteOption,
} from "./suggestions.ts";
export type { AutocompleteProps, AutocompleteOption } from "./suggestions.ts";
export function Autocomplete({
	name,
	label,
	disabled,
	options,
	value,
	onValueChange,
}: AutocompleteProps) {
	const id = React.useId();
	const [local, setLocal] = React.useState("");
	const [active, setActive] = React.useState(-1);
	const [open, setOpen] = React.useState(false);
	const composing = React.useRef(false);
	const text = value ?? local;
	const initial = React.useRef(text).current;
	const root = React.useRef<HTMLDivElement>(null);
	React.useEffect(
		() =>
			watchReset(root.current!, () => {
				if (value === undefined) setLocal(initial);
				else if (value !== initial) onValueChange?.(initial);
				close();
			}),
		[initial, value, onValueChange]
	);
	const items = matches(options, text);
	const shown = open && !disabled && items.length > 0;
	function close() {
		setOpen(false);
		setActive(-1);
	}
	function update(next: string) {
		if (value === undefined) setLocal(next);
		onValueChange?.(next);
		setActive(-1);
		setOpen(true);
	}
	function choose(item: AutocompleteOption) {
		if (!item.disabled) {
			update(item.label);
			close();
		}
	}
	React.useEffect(() => {
		if (shown && active >= 0)
			document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
	}, [shown, active, id]);
	return (
		<div ref={root} className="relative min-w-0">
			<Input
				name={name}
				disabled={disabled}
				value={text}
				placeholder={label}
				aria-label={label}
				autoComplete="off"
				role="combobox"
				aria-autocomplete="list"
				aria-expanded={shown}
				aria-controls={shown ? id : undefined}
				aria-activedescendant={shown && items[active] ? `${id}-${active}` : undefined}
				onFocus={() => setOpen(true)}
				onClick={() => setOpen(true)}
				onBlur={() => {
					composing.current = false;
					close();
				}}
				onChange={(e) => update(e.currentTarget.value)}
				onCompositionStart={() => (composing.current = true)}
				onCompositionEnd={() => (composing.current = false)}
				onKeyDown={(e) => {
					navigate(
						e.nativeEvent,
						composing.current,
						shown,
						items,
						active,
						(i) => {
							setActive(i);
							setOpen(true);
						},
						close,
						choose
					);
					if (e.nativeEvent.cancelBubble) e.stopPropagation();
				}}
			/>
			{shown && (
				<div id={id} role="listbox" aria-label={label} className={listClass}>
					{items.map((item, i) => (
						<div
							key={item.label}
							role="option"
							id={`${id}-${i}`}
							aria-selected={i === active}
							aria-disabled={!!item.disabled}
							className={optionClass}
							onMouseDown={(e) => e.preventDefault()}
							onPointerMove={() => setActive(item.disabled ? -1 : i)}
							onClick={() => choose(item)}
						>
							{item.label}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
