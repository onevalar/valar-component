<script setup lang="ts">
import { Rating } from "@valar/vue-ui/rating";
import { Button } from "@valar/vue-ui/button";
import { ref } from "vue";
const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const value = ref(3),
	saved = ref("");
function save(e: Event) {
	saved.value = String(new FormData(e.currentTarget as HTMLFormElement).get("score"));
}
</script>
<template>
	<form class="grid gap-3 rounded-lg border p-4 text-sm" @reset="saved = ''" @submit.prevent="save">
		{{ chinese ? "反馈" : "Feedback"
		}}<Rating :label="chinese ? '评分' : 'Rating'" name="score" v-model="value" />
		<div class="flex gap-2">
			<Button type="submit" variant="secondary">{{ chinese ? "保存" : "Save" }}</Button
			><Button type="reset" variant="outline">{{ chinese ? "重置" : "Reset" }}</Button>
		</div>
		<output>{{ saved }}</output>
		{{ chinese ? "只读" : "Read only" }}<Rating name="previous" :model-value="4" read-only />
		{{ chinese ? "禁用" : "Disabled" }}<Rating name="inactive" :model-value="2" disabled />
	</form>
</template>
