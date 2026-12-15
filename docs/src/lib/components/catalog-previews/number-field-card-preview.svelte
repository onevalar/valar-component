<script lang="ts">
	import { getLocale } from "$lib/i18n/index.js";
	import { NumberField } from "$lib/registry/ui/number-field/index.js";

	const zh = $derived(getLocale() === "zh");
</script>

<div class="flex w-full max-w-[260px] flex-col gap-2.5 py-2">
	<div class="flex items-center justify-between gap-3">
		<span class="text-xs text-muted-foreground">{zh ? "宽度" : "Width"}</span>
		<NumberField value={360} layout="inline" class="w-36" />
	</div>
	<div class="flex items-center justify-between gap-3">
		<span class="text-xs text-muted-foreground">{zh ? "圆角" : "Radius"}</span>
		<NumberField value={8} layout="scrub" class="w-36" />
	</div>
</div>
