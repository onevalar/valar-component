<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	let { chinese = false }: { chinese?: boolean } = $props();
	let root: HTMLDivElement;
	let open = $state(false);
	let sent = $state(false);
	let message = $state("");
	function expand(next: boolean) {
		open = next;
		sent = false;
		requestAnimationFrame(() =>
			root?.querySelector<HTMLElement>(next ? "textarea" : "button")?.focus()
		);
	}
	function send() {
		if (!message.trim()) return;
		expand(false);
		sent = true;
		message = "";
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
</script>

<section
	class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
>
	<div bind:this={root} class="grid gap-3">
		<Button
			variant="outline"
			aria-expanded={open}
			onclick={() => {
				expand(!open);
			}}>{open ? (chinese ? "关闭" : "Close") : chinese ? "反馈" : "Feedback"}</Button
		>{#if open}<div class="grid gap-2">
				<Textarea
					bind:value={message}
					aria-label={chinese ? "反馈" : "Feedback"}
					placeholder={chinese ? "哪里可以改进？" : "What could improve?"}
					onkeydown={shortcut}
				/><Button disabled={!message.trim()} onclick={send}>{chinese ? "发送" : "Send"}</Button>
			</div>{/if}{#if sent}<output>{chinese ? "已在本地记录" : "Saved locally"}</output>{/if}
	</div>
</section>
