<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { Button } from "@valar/vue-ui/button";
import { commands, labels, watchSelection, type Command, type ToolbarProps } from "../selection";
const { disabled, text, onCommand } = defineProps<ToolbarProps>();
const editor = useTemplateRef("editor"),
	bar = useTemplateRef("bar");
const active = ref<Command[]>([]);
let stop: (() => void) | undefined;
onMounted(() => {
	if (!disabled)
		stop = watchSelection(editor.value!, bar.value!, (a) => (active.value = a), onCommand);
});
onUnmounted(() => stop?.());
</script>
<template>
	<div ref="editor" class="editor" :contenteditable="!disabled" role="textbox"
		:aria-disabled="disabled" aria-multiline="true" aria-label="编辑区">
		{{ text }}
	</div>
	<div ref="bar" class="bar" hidden role="toolbar" aria-label="文字格式">
		<Button
			v-for="(c, i) in commands"
			:key="c"
			variant="ghost"
			size="icon-sm"
			:aria-pressed="active.includes(c)"
			:aria-label="labels[i]"
			:tabindex="i === 0 ? 0 : -1"
			>{{ c[0].toUpperCase() }}</Button
		>
	</div>
</template>
