<script setup lang="ts">
import { Autocomplete } from "@valar/vue-ui/autocomplete";
import { Combobox } from "@valar/vue-ui/combobox";
import { ref } from "vue";
const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const options = (
	chinese ? ["设计", "设计归档", "设计系统"] : ["Design", "Design archive", "Design system"]
).map((label, i) => ({ id: String(i), label, disabled: i === 1 }));
const value = ref(""),
	existing = ref(["0"]);
</script>
<template>
	<section class="grid min-h-64 gap-4 p-4 text-sm sm:grid-cols-2">
		<div class="min-h-48 min-w-0 space-y-2">
			<h2 class="font-medium">{{ chinese ? "自定义标签" : "Custom tag" }}</h2>
			<Autocomplete
				:label="chinese ? '输入标签' : 'Enter a tag'"
				:options="options"
				name="tag"
				v-model="value"
			/>
			<output class="block truncate text-muted-foreground">{{
				value || (chinese ? "按 Esc 保留文字" : "Esc keeps your text")
			}}</output>
		</div>
		<div class="min-w-0 space-y-2">
			<h2 class="font-medium">{{ chinese ? "已有标签" : "Existing tag" }}</h2>
			<Combobox
				class="inline-flex h-8 max-w-full items-center gap-2 rounded-md border border-input px-3 text-sm outline-none hover:bg-muted focus-visible:border-ring [&_svg]:size-4"
				:label="chinese ? '选择标签' : 'Select tag'"
				:placeholder="chinese ? '查找标签' : 'Find a tag'"
				:options="options"
				v-model="existing"
			/>
		</div>
	</section>
</template>
