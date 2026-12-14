import { Button } from "@valar/react-ui/button";
import { NativeSelect, NativeSelectOption } from "@valar/react-ui/native-select";
import { RulerSlider } from "@valar/react-ui/ruler-slider";
import { Toggle } from "@valar/react-ui/toggle";
import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { format, roll, type DigitsProps } from "../digits";
import { group } from "../fixture";
import {
	demo,
	disabled,
	external,
	initial,
	log,
	options,
	ready,
	reference,
	seed,
	toolbarProps,
	wheelProps,
	rulerProps,
	digitsProps,
} from "../fixture";
import { commands, labels, watchSelection, type Command, type ToolbarProps } from "../selection";
import { wheel, type WheelProps } from "../wheel";
import "./style.css";

function SelectionToolbar({ text, disabled, onCommand }: ToolbarProps) {
	const editor = useRef<HTMLDivElement>(null),
		bar = useRef<HTMLDivElement>(null);
	const [active, set] = useState<Command[]>([]);
	useEffect(() => {
		if (!disabled) return watchSelection(editor.current!, bar.current!, set, onCommand);
	}, [disabled, onCommand]);
	return (
		<>
			<div
				className="editor"
				ref={editor}
				contentEditable={!disabled}
				suppressContentEditableWarning
				role="textbox"
				aria-disabled={disabled}
				aria-multiline="true"
				aria-label="编辑区"
			>
				{text}
			</div>
			<div className="bar" ref={bar} hidden role="toolbar" aria-label="文字格式">
				{commands.map((c, i) => (
					<Button
						key={c}
						variant="ghost"
						size="icon-sm"
						aria-pressed={active.includes(c)}
						aria-label={labels[i]}
						tabIndex={i === 0 ? 0 : -1}
					>
						{c[0].toUpperCase()}
					</Button>
				))}
			</div>
		</>
	);
}
function WheelPicker({ options, initial, disabled, onChange, onValueCommit }: WheelProps) {
	const node = useRef<HTMLDivElement>(null);
	const [index, set] = useState(initial);
	useLayoutEffect(() => {
		if (options.length) return wheel(node.current!, options, initial, set, onChange, onValueCommit);
	}, [disabled, options, initial, onChange, onValueCommit]);
	if (!options.length) return <p>无可选时间</p>;
	return (
		<>
			<div
				ref={node}
				className="wheel"
				role="listbox"
				aria-label="小时"
				aria-orientation="vertical"
				aria-disabled={disabled}
				aria-activedescendant={`hour-${index}`}
				tabIndex={disabled ? -1 : 0}
			>
				<div>
					{options.map((o, i) => (
						<div
							role="option"
							key={o.value}
							id={`hour-${i}`}
							aria-disabled={o.disabled}
							aria-selected={i === index}
						>
							{o.label}
						</div>
					))}
				</div>
			</div>
			<input type="hidden" name="hour" disabled={disabled} value={options[index].value} />
		</>
	);
}
function NumberDisplay({ value, rolling, pad, locale, onComplete }: DigitsProps) {
	const next = format(value, pad, locale);
	const previous = useRef(next),
		node = useRef<HTMLSpanElement>(null);
	useLayoutEffect(() => {
		const cancel = roll(node.current!, previous.current, next, onComplete, rolling);
		previous.current = next;
		return cancel;
	}, [next]);
	return (
		<div className="readout">
			<span className="sr-only" aria-live="polite">
				{next}
			</span>
			<span ref={node} aria-hidden="true">
				{[...next].map((c, i) => (
					<i key={next.length - i}>{c}</i>
				))}
			</span>
		</div>
	);
}
function Demo() {
	const [value, set] = useState(seed);
	const [rolling, setRolling] = useState(false);
	const [center, setCenter] = useState(seed);
	useEffect(() => {
		ready();
		return external((n) => {
			setCenter(n);
			set(n);
		});
	}, []);
	if (demo === "toolbar")
		return reference ? (
			<div className="actions">
				{commands.map((c, i) => (
					<Toggle
						disabled={disabled}
						key={c}
						aria-label={labels[i]}
						onPressedChange={(v) => log(c, v)}
					>
						{c[0].toUpperCase()}
					</Toggle>
				))}
			</div>
		) : (
			<SelectionToolbar {...toolbarProps} />
		);
	if (demo === "wheel")
		return reference ? (
			<NativeSelect
				aria-label="小时"
				disabled={disabled || !options.length}
				defaultValue={options[initial]?.value}
				onChange={(e) => log("change", e.target.value)}
			>
				{options.map((o) => (
					<NativeSelectOption key={o.value} value={o.value} disabled={o.disabled}>
						{o.label}
					</NativeSelectOption>
				))}
			</NativeSelect>
		) : (
			<WheelPicker {...wheelProps} />
		);
	if (reference) return <RulerSlider {...rulerProps(center)} value={value} onValueChange={set} />;
	return (
		<>
			<Toggle pressed={rolling} onPressedChange={setRolling} variant="outline">
				滚动显示
			</Toggle>
			<NumberDisplay value={value} rolling={rolling} {...digitsProps} />
			<div className="actions">
				{[-1, 1, 100].map((n) => (
					<Button variant="outline" key={n} onClick={() => set((v) => v + n)}>
						{n > 0 ? "+" : ""}
						{n}
					</Button>
				))}
			</div>
		</>
	);
}
const groups = import.meta.glob<{ default: typeof Demo }>("./groups/*/Demo.tsx");
function Mounted({ App }: { App: typeof Demo }) {
	useEffect(ready, []);
	return <App />;
}
async function start() {
	const App = group ? (await groups[`./groups/${group}/Demo.tsx`]()).default : Demo;
	createRoot(document.querySelector("main")!).render(
		<StrictMode>
			<Mounted App={App} />
		</StrictMode>
	);
}
start();
