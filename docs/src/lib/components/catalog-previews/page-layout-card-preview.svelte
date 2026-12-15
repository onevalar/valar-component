<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div
	class="flex h-44 w-full max-w-[330px] overflow-hidden rounded-[10px] border-[0.5px] border-border bg-card text-card-foreground"
>
	<div class="flex w-20 shrink-0 flex-col gap-1.5 border-r-[0.5px] border-border bg-muted/35 p-2">
		<div class="h-2.5 w-10 rounded bg-foreground/20"></div>
		<div class="mt-1 h-4 rounded-md bg-accent"></div>
		<div class="h-4 rounded-md bg-muted/70"></div>
		<div class="h-4 rounded-md bg-muted/70"></div>
	</div>
	<div class="flex min-w-0 flex-1 flex-col">
		<div class="flex h-8 items-center justify-between border-b-[0.5px] border-border px-3">
			<span class="text-[11px] font-medium">{zh ? "工作区设置" : "Settings"}</span>
			<span class="h-4 w-10 rounded-full bg-secondary"></span>
		</div>
		<div class="flex flex-1 flex-col gap-2 p-3">
			<div class="flex items-center justify-between rounded-md border-[0.5px] border-border px-2.5 py-2">
				<span class="h-2 w-16 rounded bg-foreground/20"></span>
				<span class="h-3 w-6 rounded-full bg-muted"></span>
			</div>
			<div class="flex items-center justify-between rounded-md border-[0.5px] border-border px-2.5 py-2">
				<span class="h-2 w-20 rounded bg-foreground/15"></span>
				<span class="h-3 w-6 rounded-full bg-muted"></span>
			</div>
		</div>
	</div>
</div>
