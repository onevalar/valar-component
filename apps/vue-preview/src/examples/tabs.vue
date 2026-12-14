<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/vue-ui/tabs";
const chinese = new URLSearchParams(location.search).get("lang") === "zh";
</script>

<template>
	<section aria-label="Tabs examples" class="grid w-full max-w-sm gap-4 p-6 text-sm">
		<Tabs default-value="overview" activation-mode="manual" class="w-full min-w-0">
			<TabsList variant="capsule" aria-label="Project views">
				<TabsTrigger value="overview">Overview</TabsTrigger>
				<TabsTrigger value="activity">Activity</TabsTrigger>
				<TabsTrigger value="locked" disabled>Locked</TabsTrigger>
			</TabsList>
			<TabsContent value="overview">Project milestones and open issues.</TabsContent>
			<TabsContent value="activity">Recent project updates and comments.</TabsContent>
			<TabsContent value="locked">This view is unavailable.</TabsContent>
		</Tabs>
		<Tabs default-value="0" class="min-w-0">
			<TabsList variant="line" :aria-label="chinese ? '统计周期' : 'Period'">
				<TabsTrigger
					v-for="(label, i) in chinese
						? ['日', '周', '月', '年']
						: ['Day', 'Week', 'Month', 'Year']"
					:key="label"
					class="px-1"
					:value="String(i)"
					>{{ label }}</TabsTrigger
				>
			</TabsList>
			<TabsContent v-for="(count, i) in [3, 14, 52, 608]" :key="i" :value="String(i)"
				>{{ count }} {{ chinese ? "项完成" : "completed" }}</TabsContent
			>
		</Tabs>
	</section>
</template>
