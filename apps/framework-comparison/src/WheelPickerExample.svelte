<script lang="ts">
	import { WheelPicker } from "@valar/svelte-ui/wheel-picker";
	let { chinese = false } = $props();
	const options = Array.from({ length: 13 }, (_, i) => ({
		label: `${String(i + 7).padStart(2, "0")}:00`,
		value: String(i + 7),
		disabled: [0, 4, 12].includes(i),
	}));
	let value = $state("12"),
		count = $state(0);
</script>

<dialog
	open
	aria-label={chinese ? "时间设置" : "Schedule"}
	class="relative mx-auto my-4 h-72 w-full max-w-xs overflow-auto rounded-lg border bg-background p-4 text-sm text-foreground shadow-sm"
>
	<h2 class="mb-3 font-medium">{chinese ? "提醒时间" : "Reminder time"}</h2>
	<WheelPicker
		label={chinese ? "小时" : "Hour"}
		name="hour"
		{options}
		bind:value
		onValueCommit={() => count++}
	/>
	<output class="mt-3 block">{value}:00 · {chinese ? "确认次数" : "Changes"}: {count}</output>
	<p class="mt-6 text-muted-foreground">
		{chinese
			? "灰色时段不可选。用 Home 和 End 跳到首尾。"
			: "Dimmed times are unavailable. Use Home and End to jump to the first or last available time."}
	</p>
</dialog>
