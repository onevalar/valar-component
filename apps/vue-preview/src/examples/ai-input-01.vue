<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Textarea } from "@valar/vue-ui/textarea";
import { ref } from "vue";
const { chinese: zh = false } = defineProps<{ chinese?: boolean }>();
const draft = ref("");
const summary = ref(false);
const last = ref("");
function send() {
	const text = draft.value.trim();
	if (!text) return;
	last.value = (summary.value ? (zh ? "摘要" : "Summary") : zh ? "草稿" : "Draft") + " · " + text;
	draft.value = "";
}
</script>
<template>
	<div class="grid w-full max-w-xs min-w-0 gap-3 p-3 text-sm">
		<Textarea
			:aria-label="zh ? '提示词' : 'Prompt'"
			:placeholder="zh ? '输入提示词…' : 'Write a prompt…'"
			v-model="draft"
			@keydown="
				(e: KeyboardEvent) => {
					if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
						e.preventDefault();
						send();
					}
				}
			"
		/>
		<div class="flex flex-wrap gap-2">
			<Button variant="outline" @click="summary = !summary">{{
				summary ? (zh ? "摘要" : "Summary") : zh ? "草稿" : "Draft"
			}}</Button
			><Button :disabled="!draft.trim()" @click="send()">{{ zh ? "发送" : "Send" }}</Button>
		</div>
		<output class="wrap-anywhere whitespace-pre-wrap">{{ last }}</output>
	</div>
</template>
