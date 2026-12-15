<script lang="ts">
	import XIcon from "@lucide/svelte/icons/x";
	import { getLocale } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex h-60 w-full items-center justify-center bg-foreground/[0.04] p-4 dark:bg-black/40">
	<div
		class="flex w-full max-w-[300px] flex-col gap-3 rounded-[12px] border-[0.5px] border-border bg-popover p-4 text-popover-foreground shadow-[0_8px_24px_rgb(0_0_0/0.12)]"
	>
		<div class="flex items-start justify-between gap-2">
			<div class="flex flex-col gap-0.5">
				<span class="text-[13px] font-semibold tracking-tight">
					{zh ? "编辑项目" : "Edit project"}
				</span>
				<span class="text-xs text-muted-foreground">
					{zh ? "更新名称与当前可见状态。" : "Update name and visibility."}
				</span>
			</div>
			<span class="flex size-6 items-center justify-center rounded-md text-muted-foreground">
				<XIcon class="size-3.5" />
			</span>
		</div>
		<Input value={zh ? "Valar 设计系统" : "Valar Design System"} readonly class="h-8 text-xs" />
		<div class="flex justify-end gap-2 pt-0.5">
			<Button size="sm" variant="outline">{zh ? "取消" : "Cancel"}</Button>
			<Button size="sm" variant="secondary">{zh ? "保存" : "Save"}</Button>
		</div>
	</div>
</div>
