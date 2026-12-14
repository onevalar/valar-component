<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let step = $state(0);
	$effect(() => {
		if (step === 0) return;
		const id = window.setTimeout(() => {
			step = step === 1 ? 2 : 0;
		}, 900);
		return () => clearTimeout(id);
	});
</script>

<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
	<div aria-live="polite">
		<Button
			aria-disabled={step !== 0}
			class={"min-w-24"}
			onclick={() => {
				if (step === 0) {
					step = 1;
				}
			}}
			>{step === 0
				? zh
					? "保存"
					: "Save"
				: step === 1
					? zh
						? "保存中…"
						: "Saving…"
					: zh
						? "已保存"
						: "Saved"}</Button
		>
	</div>
</div>
