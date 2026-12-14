<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Textarea } from "@valar/vue-ui/textarea";
import { ref } from "vue";
const { chinese = false } = defineProps<{ chinese?: boolean }>();
const root = ref<HTMLDivElement>();
const open = ref(false);
const sent = ref(false);
const message = ref("");
function expand(next: boolean) {
	open.value = next;
	sent.value = false;
	requestAnimationFrame(() =>
		root.value?.querySelector<HTMLElement>(next ? "textarea" : "button")?.focus()
	);
}
function send() {
	if (!message.value.trim()) return;
	expand(false);
	sent.value = true;
	message.value = "";
}
function shortcut(event: KeyboardEvent) {
	if (event.isComposing) return;
	if (event.key === "Escape") {
		event.preventDefault();
		expand(false);
	} else if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
		event.preventDefault();
		send();
	}
}
</script>
<template>
	<section
		class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
	>
		<div ref="root" class="grid gap-3">
			<Button variant="outline" :aria-expanded="open" @click="expand(!open)">{{
				open ? (chinese ? "关闭" : "Close") : chinese ? "反馈" : "Feedback"
			}}</Button
			><template v-if="open"
				><div class="grid gap-2">
					<Textarea
						v-model="message"
						:aria-label="chinese ? '反馈' : 'Feedback'"
						:placeholder="chinese ? '哪里可以改进？' : 'What could improve?'"
						@keydown="shortcut"
					/><Button :disabled="!message.trim()" @click="send">{{
						chinese ? "发送" : "Send"
					}}</Button>
				</div></template
			><template v-if="sent"
				><output>{{ chinese ? "已在本地记录" : "Saved locally" }}</output></template
			>
		</div>
	</section>
</template>
