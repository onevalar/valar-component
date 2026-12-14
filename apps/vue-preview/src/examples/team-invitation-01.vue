<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Input } from "@valar/vue-ui/input";
import { ref } from "vue";
const { chinese = false } = defineProps<{ chinese?: boolean }>();
const email = ref("");
const pending = ref<{ address: string; editor: boolean }[]>([]);
import { computed } from "vue";
const duplicate = computed(() =>
	pending.value.some((item) => item.address === email.value.trim().toLowerCase())
);
function invite() {
	const address = email.value.trim().toLowerCase();
	if (!address || duplicate.value) return;
	pending.value = [...pending.value, { address, editor: false }];
	email.value = "";
}
</script>
<template>
	<section
		class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
	>
		<form
			class="grid min-w-0 gap-2"
			@submit="
				$event.preventDefault();
				invite();
			"
		>
			<strong>{{ chinese ? "邀请同事" : "Invite teammates" }}</strong
			><Input
				type="email"
				required
				placeholder="name@example.com"
				:aria-label="chinese ? '邮箱' : 'Email'"
				v-model="email"
			/><template v-if="duplicate"
				><span role="alert">{{ chinese ? "已邀请该邮箱" : "Already invited" }}</span></template
			><Button type="submit" :disabled="duplicate || !email.trim()">{{
				chinese ? "邀请" : "Invite"
			}}</Button>
		</form>
		<output class="text-muted-foreground"
			>{{ chinese ? "等待接受" : "Pending" }} · {{ pending.length }}</output
		>
		<div
			v-for="(item, i) in pending"
			:key="item.address"
			class="grid min-w-0 gap-2 border-t border-border pt-2"
		>
			<span class="break-all">{{ item.address }}</span>
			<div class="flex flex-wrap gap-2">
				<Button
					size="sm"
					variant="outline"
					:aria-pressed="item.editor"
					@click="item.editor = !item.editor"
					>{{
						item.editor ? (chinese ? "编辑者" : "Editor") : chinese ? "查看者" : "Viewer"
					}}</Button
				><Button size="sm" variant="ghost" @click="pending = pending.filter((x) => x !== item)">{{
					chinese ? "撤销" : "Revoke"
				}}</Button>
			</div>
		</div>
	</section>
</template>
