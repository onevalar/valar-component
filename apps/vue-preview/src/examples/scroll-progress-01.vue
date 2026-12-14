<script setup lang="ts">
import { Progress } from "@valar/vue-ui/progress";
import { ref } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const percent = ref(0);
function update(el: HTMLElement) {
	const range = el.scrollHeight - el.clientHeight;
	percent.value = range ? Math.min(100, Math.max(0, Math.round((el.scrollTop * 100) / range))) : 0;
}
</script>
<template>
	<section class="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
		<div>{{ zh ? "阅读进度" : "Reading progress" }} · {{ percent }}%</div>
		<Progress :value="percent" :aria-label="zh ? '阅读进度' : 'Reading progress'" />
		<div
			role="region"
			:aria-label="zh ? '更新记录' : 'Changelog'"
			tabindex="0"
			class="h-36 overflow-auto rounded-lg border px-3 outline-none focus-visible:border-ring"
			@scroll="update($event.currentTarget as HTMLElement)"
		>
			<template
				v-for="item in zh
					? [
							'开放团队邀请',
							'加入草稿保存',
							'改进全文搜索',
							'新增深色主题',
							'修复导出日期',
							'支持离线编辑',
							'增加键盘快捷键',
							'同步成员权限',
						]
					: [
							'Team invitations',
							'Draft recovery',
							'Full text search',
							'Dark theme',
							'Export date fix',
							'Offline editing',
							'Keyboard shortcuts',
							'Member permissions',
						]"
				:key="item"
				><p class="border-b py-3">{{ item }}</p></template
			>
		</div>
	</section>
</template>
