<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex flex-col items-start gap-2 py-2">
	<span class="text-xs font-medium text-foreground underline decoration-border underline-offset-4">
		@jordan
	</span>
	<div
		class="flex w-64 items-start gap-3 rounded-[10px] border-[0.5px] border-border bg-popover p-3 text-popover-foreground shadow-[0_6px_20px_rgb(0_0_0/0.1)]"
	>
		<div
			class="flex size-8 shrink-0 items-center justify-center rounded-full border-[0.5px] border-border bg-secondary text-xs font-medium text-foreground"
		>
			JL
		</div>
		<div class="flex min-w-0 flex-col gap-1">
			<div class="flex items-center gap-1.5">
				<span class="text-xs font-semibold">Jordan Lee</span>
				<span class="text-[11px] text-muted-foreground">@jordan</span>
			</div>
			<p class="text-[11px] leading-snug text-muted-foreground">
				{zh ? "负责设计系统与组件规范验收。" : "Design systems and component review."}
			</p>
			<div class="flex items-center gap-1 pt-0.5 text-[11px] text-muted-foreground">
				<CalendarIcon class="size-3" />
				<span>{zh ? "2024 年加入" : "Joined 2024"}</span>
			</div>
		</div>
	</div>
</div>
