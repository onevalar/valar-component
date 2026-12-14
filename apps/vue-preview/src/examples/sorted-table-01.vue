<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@valar/vue-ui/table";
import { ref, computed } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const page = ref(0);
const asc = ref(true);
const projects = ["Atlas", "Orbit", "Nova", "Delta", "Echo"].map((name, i) => ({
	name,
	count: [12, 2, 31, 8, 4][i],
}));
const rows = computed(() =>
	[...projects]
		.sort((a, b) => (asc.value ? 1 : -1) * (a.count - b.count))
		.slice(page.value * 2, page.value * 2 + 2)
);
</script>
<template>
	<section class="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
		<Table
			><TableHeader
				><TableRow
					><TableHead>{{ zh ? "项目" : "Project" }}</TableHead
					><TableHead :aria-sort="asc ? 'ascending' : 'descending'"
						><Button
							variant="ghost"
							size="sm"
							@click="
								asc = !asc;
								page = 0;
							"
							>{{ zh ? "任务" : "Issues" }} {{ asc ? "↑" : "↓" }}</Button
						></TableHead
					></TableRow
				></TableHeader
			><TableBody
				><TableRow v-for="item in rows" :key="item.name"
					><TableCell>{{ item.name }}</TableCell
					><TableCell>{{ item.count }}</TableCell></TableRow
				></TableBody
			></Table
		>
		<div class="flex flex-wrap items-center justify-between gap-2">
			<Button size="sm" variant="outline" :disabled="page === 0" @click="page = page - 1">{{
				zh ? "上一页" : "Back"
			}}</Button
			><span role="status">{{ page + 1 }} / 3</span
			><Button size="sm" variant="outline" :disabled="page === 2" @click="page = page + 1">{{
				zh ? "下一页" : "Next"
			}}</Button>
		</div>
	</section>
</template>
