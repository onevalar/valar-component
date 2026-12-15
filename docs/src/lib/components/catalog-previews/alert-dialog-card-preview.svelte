<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex h-60 w-full items-center justify-center bg-foreground/[0.04] p-4 dark:bg-black/40">
	<div
		class="flex w-full max-w-[295px] flex-col gap-3 rounded-[12px] border-[0.5px] border-border bg-popover p-4 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.12)]"
	>
		<div class="flex flex-col gap-1">
			<span class="text-[13px] font-semibold tracking-tight">
				{zh ? "放弃未保存草稿？" : "Discard draft?"}
			</span>
			<span class="text-xs leading-relaxed text-muted-foreground">
				{zh
					? "当前修改尚未保存，关闭后将无法恢复。"
					: "Unsaved changes will be permanently removed."}
			</span>
		</div>
		<div class="flex justify-end gap-2 pt-1">
			<Button size="sm" variant="outline">{zh ? "取消" : "Cancel"}</Button>
			<Button size="sm" variant="destructive">{zh ? "放弃" : "Discard"}</Button>
		</div>
	</div>
</div>
