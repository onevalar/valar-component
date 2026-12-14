<script setup lang="ts">
import { NumberDisplay } from "@valar/vue-ui/number-display";
import { Button } from "@valar/vue-ui/button";
import { ref } from "vue";
const chinese = new URLSearchParams(location.search).get("lang") === "zh";
const value = ref(999),
	rolling = ref(false),
	count = ref(0);
</script>
<template>
	<section class="grid gap-3 rounded-lg border p-4 text-sm">
		{{ chinese ? "项目" : "Projects" }}
		<strong class="text-2xl"
			><NumberDisplay :value="value" :rolling="rolling" locale="en-US" @complete="count++"
		/></strong>
		<div class="flex gap-2" dir="ltr">
			<Button variant="secondary" @click="value--">−1</Button><Button variant="secondary" @click="value++">+1</Button
			><Button variant="outline" :aria-pressed="rolling" @click="rolling = !rolling">{{
				rolling ? (chinese ? "滚动" : "Rolling") : chinese ? "即时" : "Instant"
			}}</Button>
		</div>
		<small>{{ chinese ? "更新次数" : "Updates" }}: {{ count }}</small>
	</section>
</template>
