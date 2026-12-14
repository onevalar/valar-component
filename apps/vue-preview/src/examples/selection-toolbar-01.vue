<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Textarea } from "@valar/vue-ui/textarea";
import { ref } from "vue";
const { chinese = false } = defineProps<{ chinese?: boolean }>();
const root = ref<HTMLDivElement>();
const selected = ref(false);
function track() {
	const field = root.value?.querySelector("textarea");
	selected.value = !!field && field.selectionStart !== field.selectionEnd;
}
function format(mark: string) {
	const field = root.value?.querySelector("textarea");
	if (!field) return;
	const { selectionStart: start, selectionEnd: end, value } = field;
	if (start === end) return;
	const before = value.slice(0, start),
		after = value.slice(end);
	const remove = before.endsWith(mark) && after.startsWith(mark);
	const offset = remove ? -mark.length : mark.length;
	const text = value.slice(start, end);
	field.setRangeText(
		remove ? text : mark + text + mark,
		remove ? start - mark.length : start,
		remove ? end + mark.length : end
	);
	field.dispatchEvent(new Event("input", { bubbles: true }));
	field.focus();
	field.setSelectionRange(start + offset, end + offset);
}
function shortcut(event: KeyboardEvent) {
	if (event.isComposing || !(event.metaKey || event.ctrlKey)) return;
	const key = event.key.toLowerCase();
	if (key === "b" || key === "i") {
		event.preventDefault();
		format(key === "b" ? "**" : "_");
	}
}
</script>
<template>
	<section
		class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
	>
		<div ref="root" class="grid gap-2">
			<Textarea
				:aria-label="chinese ? 'Markdown 编辑区' : 'Markdown editor'"
				:default-value="chinese ? '选中文字后设置格式。' : 'Select text to format it.'"
				@select="track"
				@keydown="shortcut"
			/>
			<div role="group" :aria-label="chinese ? '格式' : 'Format'" class="flex flex-wrap gap-2">
				<Button size="sm" variant="outline" :disabled="!selected" @click="format('**')">{{
					chinese ? "加粗" : "Bold"
				}}</Button
				><Button size="sm" variant="outline" :disabled="!selected" @click="format('_')">{{
					chinese ? "斜体" : "Italic"
				}}</Button
				><Button size="sm" variant="outline" :disabled="!selected" @click="format('~~')">{{
					chinese ? "删除线" : "Strike"
				}}</Button>
			</div>
		</div>
	</section>
</template>
