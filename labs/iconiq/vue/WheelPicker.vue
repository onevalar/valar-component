<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from "vue";
import { wheel, type WheelProps } from "../wheel";
const { disabled, initial, options, onChange, onValueCommit } = defineProps<WheelProps>();
const node = useTemplateRef("listbox");
const index = ref(initial);
let stop: (() => void) | undefined;
onMounted(() => {
	if (node.value)
		stop = wheel(node.value, options, initial, (i) => (index.value = i), onChange, onValueCommit);
});
onUnmounted(() => stop?.());
</script>
<template>
	<template v-if="options.length">
		<div
			ref="listbox"
			class="wheel"
			role="listbox"
			aria-label="小时"
			aria-orientation="vertical"
			:aria-disabled="disabled"
			:aria-activedescendant="`hour-${index}`"
			:tabindex="disabled ? -1 : 0"
		>
			<div>
				<div
					v-for="(o, i) in options"
					:key="o.value"
					role="option"
					:id="`hour-${i}`"
					:aria-disabled="o.disabled"
					:aria-selected="i === index"
				>
					{{ o.label }}
				</div>
			</div>
		</div>
		<input type="hidden" name="hour" :disabled="disabled" :value="options[index].value" />
	</template>
	<p v-else>无可选时间</p>
</template>
