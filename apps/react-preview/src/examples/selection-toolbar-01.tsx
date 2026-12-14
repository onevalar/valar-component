import { Button } from "@valar/react-ui/button";
import { Textarea } from "@valar/react-ui/textarea";
import { useState, useRef } from "react";
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const root = useRef<HTMLDivElement>(null);
	const [selected, setSelected] = useState(false);
	function track() {
		const field = root.current?.querySelector("textarea");
		setSelected(!!field && field.selectionStart !== field.selectionEnd);
	}
	function format(mark: string) {
		const field = root.current?.querySelector("textarea");
		if (!field) return;
		const { selectionStart: start, selectionEnd: end, value } = field;
		if (start === end) return;
		const before = value.slice(0, start),
			after = value.slice(end);
		const remove = before.endsWith(mark) && after.startsWith(mark);
		const offset = remove ? -mark.length : mark.length;
		const text = value.slice(start, end);
		field.setRangeText(
			remove ? text : mark + text + mark,
			remove ? start - mark.length : start,
			remove ? end + mark.length : end
		);
		field.dispatchEvent(new Event("input", { bubbles: true }));
		field.focus();
		field.setSelectionRange(start + offset, end + offset);
	}
	function shortcut(event: KeyboardEvent) {
		if (event.isComposing || !(event.metaKey || event.ctrlKey)) return;
		const key = event.key.toLowerCase();
		if (key === "b" || key === "i") {
			event.preventDefault();
			format(key === "b" ? "**" : "_");
		}
	}
	return (
		<section className="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground">
			<div ref={root} className="grid gap-2">
				<Textarea
					aria-label={chinese ? "Markdown 编辑区" : "Markdown editor"}
					defaultValue={chinese ? "选中文字后设置格式。" : "Select text to format it."}
					onSelect={track}
					onKeyDown={(event) => shortcut(event.nativeEvent)}
				/>
				<div role="group" aria-label={chinese ? "格式" : "Format"} className="flex flex-wrap gap-2">
					<Button
						size="sm"
						variant="outline"
						disabled={!selected}
						onClick={() => {
							format("**");
						}}
					>
						{chinese ? "加粗" : "Bold"}
					</Button>
					<Button
						size="sm"
						variant="outline"
						disabled={!selected}
						onClick={() => {
							format("_");
						}}
					>
						{chinese ? "斜体" : "Italic"}
					</Button>
					<Button
						size="sm"
						variant="outline"
						disabled={!selected}
						onClick={() => {
							format("~~");
						}}
					>
						{chinese ? "删除线" : "Strike"}
					</Button>
				</div>
			</div>
		</section>
	);
}
