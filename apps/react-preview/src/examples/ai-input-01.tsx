import { Button } from "@valar/react-ui/button";
import { Textarea } from "@valar/react-ui/textarea";
import { useState } from "react";
export default function Example({ chinese: zh = false }: { chinese?: boolean }) {
	const [draft, setDraft] = useState("");
	const [summary, setSummary] = useState(false);
	const [last, setLast] = useState("");
	function send() {
		const text = draft.trim();
		if (!text) return;
		setLast((summary ? (zh ? "摘要" : "Summary") : zh ? "草稿" : "Draft") + " · " + text);
		setDraft("");
	}
	return (
		<div className="grid w-full max-w-xs min-w-0 gap-3 p-3 text-sm">
			<Textarea
				aria-label={zh ? "提示词" : "Prompt"}
				placeholder={zh ? "输入提示词…" : "Write a prompt…"}
				value={draft}
				onChange={(e) => setDraft(e.currentTarget.value)}
				onKeyDown={(e) => {
					if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
						e.preventDefault();
						send();
					}
				}}
			/>
			<div className="flex flex-wrap gap-2">
				<Button
					variant="outline"
					onClick={() => {
						setSummary(!summary);
					}}
				>
					{summary ? (zh ? "摘要" : "Summary") : zh ? "草稿" : "Draft"}
				</Button>
				<Button
					disabled={!draft.trim()}
					onClick={() => {
						send();
					}}
				>
					{zh ? "发送" : "Send"}
				</Button>
			</div>
			<output className="wrap-anywhere whitespace-pre-wrap">{last}</output>
		</div>
	);
}
