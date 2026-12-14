<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let open = $state(true);
	let details = $state(false);
</script>

<section class="mx-auto grid w-full min-w-0 max-w-md gap-3 p-3 text-sm">
	<div class="flex flex-wrap items-center gap-2 rounded-xl border bg-muted p-3">
		{#if open}<strong class="grow">{zh ? "离线编辑已上线" : "Offline editing is here"}</strong>
			<Button
				size="sm"
				variant="outline"
				aria-expanded={details}
				onclick={() => {
					details = !details;
				}}
			>
				{zh ? "详情" : "Details"}
			</Button>{/if}<Button
			size="sm"
			variant="ghost"
			onclick={() => {
				open = !open;
				details = false;
			}}
		>
			{open ? (zh ? "关闭" : "Dismiss") : zh ? "恢复公告" : "Restore announcement"}
		</Button>{#if open && details}<p class="w-full">
				{zh ? "重新联网后自动同步草稿。" : "Drafts sync when you reconnect."}
			</p>{/if}
	</div>
</section>
