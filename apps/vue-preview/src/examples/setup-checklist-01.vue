<script setup lang="ts">
import { Checkbox } from "@valar/vue-ui/checkbox";
import { Progress } from "@valar/vue-ui/progress";
import { ref } from "vue";
const { chinese = false } = defineProps<{ chinese?: boolean }>();
const done = ref([true, false, false]);
const tasks = computed(() =>
	chinese
		? ["创建工作区", "邀请同事", "发布首个项目"]
		: ["Create workspace", "Invite teammates", "Publish first project"]
);
const count = computed(() => done.value.filter(Boolean).length);
import { computed } from "vue";
</script>
<template>
	<section
		class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
	>
		<div class="flex justify-between gap-2">
			<strong>{{ chinese ? "工作区设置" : "Workspace setup" }}</strong
			><output>{{ count }} / {{ tasks.length }}</output>
		</div>
		<Progress
			:aria-label="chinese ? '工作区设置' : 'Workspace setup'"
			:value="count"
			:max="tasks.length"
		/><label v-for="(task, i) in tasks" :key="task" class="flex items-center gap-2"
			><Checkbox v-model="done[i]" /><span
				:class="done[i] ? 'text-muted-foreground line-through' : ''"
				>{{ task }}</span
			></label
		>
	</section>
</template>
