import { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { RollingDigits } from "./registry/rolling-digits";
import { SelectionToolbar } from "./registry/selectiontoolbar";
import { WheelPicker, WheelPickerColumn } from "./registry/wheel-picker";
import {
	demo,
	group,
	disabled,
	external,
	initial,
	locale,
	log,
	options,
	pad,
	ready,
	seed,
	text,
} from "../fixture";
import "./style.css";

const theme = parent.getComputedStyle(parent.document.documentElement);
for (const token of [
	"card",
	"foreground",
	"muted-foreground",
	"background",
	"border",
	"input",
	"ring",
	"radius",
	"primary",
	"primary-foreground",
	"muted",
	"accent",
	"accent-foreground",
	"card-foreground",
	"secondary",
	"secondary-foreground",
	"destructive",
	"popover",
	"popover-foreground",
	"chart-1",
	"chart-2",
	"chart-3",
	"chart-4",
	"chart-5",
]) {
	document.documentElement.style.setProperty(`--${token}`, theme.getPropertyValue(`--${token}`));
}
function Source({ Toolbar = SelectionToolbar }) {
	const editor = useRef<HTMLDivElement>(null);
	const [value, setValue] = useState(seed);
	useEffect(() => {
		ready();
		return external(setValue);
	}, []);
	if (demo === "toolbar")
		return (
			<>
				<div
					className="editor"
					ref={editor}
					contentEditable={!disabled}
					suppressContentEditableWarning
					role="textbox"
					aria-label="编辑区"
				>
					{text}
				</div>
				<Toolbar containerRef={editor} disabled={disabled} onCommand={(c) => log("command", c)} />
			</>
		);
	if (demo === "wheel")
		return (
			<WheelPicker aria-label="时间">
				<WheelPickerColumn
					aria-label="小时"
					options={options}
					defaultValue={options[initial]?.value}
					name="hour"
					disabled={disabled}
					onChange={(...args) => log("change", ...args)}
					onValueCommit={(...args) => log("commit", ...args)}
				/>
			</WheelPicker>
		);
	return (
		<>
			<div className="readout">
				<RollingDigits
					value={value}
					pad={pad}
					locale={locale}
					startOnView={false}
					coalesceUpdates
					onAnimationComplete={() => log("complete")}
				/>
			</div>
			<div className="actions">
				{[-1, 1, 100].map((n) => (
					<button key={n} onClick={() => setValue((v) => v + n)}>
						{n > 0 ? "+" : ""}
						{n}
					</button>
				))}
			</div>
		</>
	);
}
const groups = import.meta.glob("./groups/*/Demo.tsx");
const variants = import.meta.glob("./registry/[br]-*.tsx");
function Mounted({ App }) {
	useEffect(ready, []);
	return <App />;
}
async function start() {
	const alternate = new URLSearchParams(location.search).get("alternate");
	let App = Source;
	if (alternate) {
		const components = await variants[`./registry/${alternate}.tsx`]();
		const { Alternate } = await import("./Alternate");
		App =
			demo === "toolbar"
				? () => <Source Toolbar={components.SelectionToolbar} />
				: () => <Alternate ui={components} />;
	} else if (group) App = (await groups[`./groups/${group}/Demo.tsx`]()).default;
	createRoot(document.querySelector("main")!).render(<Mounted App={App} />);
}
start();
