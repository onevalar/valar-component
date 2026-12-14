<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let more = $state(false);
	let selected = $state([true, false, false, false]);
</script>

<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
	<strong>{zh ? "通知" : "Notifications"} · {selected.filter(Boolean).length}/4</strong
	>{#each (zh ? ["提及", "回复", "项目更新", "每周摘要"] : ["Mentions", "Replies", "Project updates", "Weekly digest"]).slice(0, more ? 4 : 2) as item, j}<label
			class="flex items-center gap-2"><Checkbox bind:checked={selected[j]} />{item}</label
		>{/each}<Button
		aria-expanded={more}
		variant="ghost"
		onclick={() => {
			more = !more;
		}}>{more ? (zh ? "收起" : "Show less") : zh ? "展开全部" : "Show all"}</Button
	>
</div>
