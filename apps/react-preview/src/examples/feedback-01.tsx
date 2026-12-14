import { Button } from "@valar/react-ui/button";
import { Textarea } from "@valar/react-ui/textarea";
import { useState, useRef } from "react";
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const root = useRef<HTMLDivElement>(null);
	const [open, setOpen] = useState(false);
	const [sent, setSent] = useState(false);
	const [message, setMessage] = useState("");
	function expand(next: boolean) {
		setOpen(next);
		setSent(false);
		requestAnimationFrame(() =>
			root.current?.querySelector<HTMLElement>(next ? "textarea" : "button")?.focus()
		);
	}
	function send() {
		if (!message.trim()) return;
		expand(false);
		setSent(true);
		setMessage("");
	}
	function shortcut(event: KeyboardEvent) {
		if (event.isComposing) return;
		if (event.key === "Escape") {
			event.preventDefault();
			expand(false);
		} else if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
			event.preventDefault();
			send();
		}
	}
	return (
		<section className="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground">
			<div ref={root} className="grid gap-3">
				<Button
					variant="outline"
					aria-expanded={open}
					onClick={() => {
						expand(!open);
					}}
				>
					{open ? (chinese ? "关闭" : "Close") : chinese ? "反馈" : "Feedback"}
				</Button>
				{open && (
					<div className="grid gap-2">
						<Textarea
							value={message}
							onChange={(e) => setMessage(e.currentTarget.value)}
							aria-label={chinese ? "反馈" : "Feedback"}
							placeholder={chinese ? "哪里可以改进？" : "What could improve?"}
							onKeyDown={(event) => shortcut(event.nativeEvent)}
						/>
						<Button disabled={!message.trim()} onClick={send}>
							{chinese ? "发送" : "Send"}
						</Button>
					</div>
				)}
				{sent && <output>{chinese ? "已在本地记录" : "Saved locally"}</output>}
			</div>
		</section>
	);
}
