<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let running = $state(true);
	let step = $state(0);
	$effect(() => {
		if (!running) return;
		const id = window.setInterval(() => {
			step = (step + 1) % 3;
		}, 1800);
		return () => clearInterval(id);
	});
</script>

<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
	<div class="flex items-center gap-2">
		<span
			aria-hidden="true"
			class={running ? "size-2 rounded-full bg-primary motion-safe:animate-pulse" : "hidden"}
		></span><span
			>{running
				? (zh ? ["思考中…", "整理信息…", "检查结果…"] : ["Thinking…", "Organizing…", "Checking…"])[
						step
					]
				: zh
					? "已停止"
					: "Stopped"}</span
		>
	</div>
	<Button
		variant="outline"
		onclick={() => {
			running = !running;
			step = 0;
		}}>{running ? (zh ? "停止" : "Stop") : zh ? "重新开始" : "Restart"}</Button
	>
</div>
