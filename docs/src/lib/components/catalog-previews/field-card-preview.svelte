<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex w-full max-w-[290px] flex-col gap-2.5 py-2">
	<div class="flex flex-col gap-1">
		<Label class="text-xs font-medium">
			{zh ? "团队标识" : "Team key"} <span class="text-destructive">*</span>
		</Label>
		<Input value="VLR" readonly class="h-8 text-xs" />
		<span class="text-[11px] text-muted-foreground">
			{zh ? "用于议题编号前缀（如 VLR-42）" : "Prefix for issue IDs (e.g. VLR-42)"}
		</span>
	</div>
</div>
