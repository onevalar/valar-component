<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let draft = $state("");
	let summary = $state(false);
	let last = $state("");
	function send() {
		const text = draft.trim();
		if (!text) return;
		last = (summary ? (zh ? "摘要" : "Summary") : zh ? "草稿" : "Draft") + " · " + text;
		draft = "";
	}
</script>

<div class="grid w-full max-w-xs min-w-0 gap-3 p-3 text-sm">
	<Textarea
		aria-label={zh ? "提示词" : "Prompt"}
		placeholder={zh ? "输入提示词…" : "Write a prompt…"}
		bind:value={draft}
		onkeydown={(e) => {
			if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
				e.preventDefault();
				send();
			}
		}}
	/>
	<div class="flex flex-wrap gap-2">
		<Button
			variant="outline"
			onclick={() => {
				summary = !summary;
			}}>{summary ? (zh ? "摘要" : "Summary") : zh ? "草稿" : "Draft"}</Button
		><Button
			disabled={!draft.trim()}
			onclick={() => {
				send();
			}}>{zh ? "发送" : "Send"}</Button
		>
	</div>
	<output class="wrap-anywhere whitespace-pre-wrap">{last}</output>
</div>
