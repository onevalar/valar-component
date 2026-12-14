<script setup lang="ts">
import { Toggle } from "@valar/vue-ui/toggle";
import { ref } from "vue";

const bold = ref(false);
const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const active = ref(0);
const paths = [
	"M2 3h12M2 8h12M2 13h12",
	"M2 2h12v12H2zM8 2v12M2 8h12",
	"M2 2h12v12H2zM6 2v12M10 2v12",
];
</script>

<template>
	<section aria-label="Toggle examples" class="grid w-full max-w-sm gap-4 p-6 text-sm">
		<div class="flex flex-wrap gap-2">
			<Toggle v-model="bold">
				<svg
					aria-hidden="true"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M6 12h9a4 4 0 0 1 0 8H6zM6 4h8a4 4 0 1 1 0 8H6z" />
				</svg>
				Bold
			</Toggle>
			<Toggle variant="outline" size="sm" disabled>Locked style</Toggle>
		</div>
		<p :class="{ 'font-bold': bold }">Draft a project update.</p>
		<div role="group" :aria-label="chinese ? '视图' : 'Views'" class="flex flex-wrap gap-1">
			<Toggle
				v-for="(label, i) in chinese ? ['列表', '网格', '列'] : ['List', 'Grid', 'Columns']"
				:key="label"
				class="group"
				variant="outline"
				size="sm"
				:aria-label="label"
				:model-value="active === i"
				@update:model-value="active = $event ? i : -1"
			>
				<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor">
					<path :d="paths[i]" />
				</svg>
				<span
					class="hidden group-hover:inline group-focus-visible:inline group-aria-pressed:inline"
					>{{ label }}</span
				>
			</Toggle>
		</div>
	</section>
</template>
