import type { FileUploadUploadContext } from "../groups/workflow/data";
import "../groups/workflow/workflow.css";
import "../groups/chat/chat.css";

export async function upload(file: File, { signal }: FileUploadUploadContext) {
	const response = await fetch("/upload", { method: "POST", body: file, signal });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
}

export function complete() {
	document.querySelector("output")!.append("✓");
}

export function connect(render: (text: string) => void) {
	const button = document.querySelector<HTMLButtonElement>("button[data-stream]")!;
	const decoder = new TextDecoder("utf-8", { fatal: true });
	let offset = 0;
	let text = "";
	const controller = new AbortController();
	window.addEventListener("pagehide", () => controller.abort(), { once: true });
	button.onclick = async () => {
		button.disabled = true;
		button.textContent = "接收中";
		try {
			const response = await fetch(`/stream?offset=${offset}`, { signal: controller.signal });
			if (!response.ok || !response.body) throw new Error("Stream unavailable");
			const reader = response.body.getReader();
			while (true) {
				const { value, done } = await reader.read();
				if (done) break;
				text += decoder.decode(value, { stream: true });
				offset += value.byteLength;
				render(text);
			}
			render(text + decoder.decode());
			button.textContent = "已完成";
		} catch {
			button.textContent = "中断，继续";
			button.disabled = false;
		}
	};
}
