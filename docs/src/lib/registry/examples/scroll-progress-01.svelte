<script lang="ts">
	import { Progress } from "$lib/registry/ui/progress/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let percent = $state(0);
	function update(el: HTMLElement) {
		const range = el.scrollHeight - el.clientHeight;
		percent = range ? Math.min(100, Math.max(0, Math.round((el.scrollTop * 100) / range))) : 0;
	}
</script>

<section class="mx-auto grid w-full min-w-0 max-w-md gap-3 p-3 text-sm">
	<div>{zh ? "阅读进度" : "Reading progress"} · {percent}%</div>
	<Progress value={percent} aria-label={zh ? "阅读进度" : "Reading progress"} />
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users scroll this region with Home and End.) -->
	<div
		role="region"
		aria-label={zh ? "更新记录" : "Changelog"}
		tabindex="0"
		class="h-36 overflow-auto rounded-lg border px-3 outline-none focus-visible:border-ring"
		onscroll={(e) => update(e.currentTarget)}
	>
		{#each zh ? ["开放团队邀请", "加入草稿保存", "改进全文搜索", "新增深色主题", "修复导出日期", "支持离线编辑", "增加键盘快捷键", "同步成员权限"] : ["Team invitations", "Draft recovery", "Full text search", "Dark theme", "Export date fix", "Offline editing", "Keyboard shortcuts", "Member permissions"] as item (item)}<p
				class="border-b py-3"
			>
				{item}
			</p>{/each}
	</div>
</section>
