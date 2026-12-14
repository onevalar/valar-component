<script setup lang="ts">
import { WheelPicker } from "@valar/vue-ui/wheel-picker";
import { ref } from "vue";
const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const options = Array.from({ length: 13 }, (_, i) => ({
	label: `${String(i + 7).padStart(2, "0")}:00`,
	value: String(i + 7),
	disabled: [0, 4, 12].includes(i),
}));
const value = ref("12"),
	count = ref(0);
</script>
<template>
	<dialog
		open
		:aria-label="chinese ? '时间设置' : 'Schedule'"
		class="relative mx-auto my-4 h-72 w-full max-w-xs overflow-auto rounded-lg border bg-background p-4 text-sm text-foreground shadow-sm"
	>
		<h2 class="mb-3 font-medium">{{ chinese ? "提醒时间" : "Reminder time" }}</h2>
		<WheelPicker
			:label="chinese ? '小时' : 'Hour'"
			name="hour"
			:options="options"
			v-model="value"
			@value-commit="count++"
		/>
		<output class="mt-3 block"
			>{{ value }}:00 · {{ chinese ? "确认次数" : "Changes" }}: {{ count }}</output
		>
		<p class="mt-6 text-muted-foreground">
			{{
				chinese
					? "灰色时段不可选。用 Home 和 End 跳到首尾。"
					: "Dimmed times are unavailable. Use Home and End to jump to the first or last available time."
			}}
		</p>
	</dialog>
</template>
