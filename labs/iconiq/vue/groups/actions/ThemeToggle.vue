<script setup lang="ts">
import { Toggle } from "@valar/vue-ui/toggle";
import ActionIcon from "./ActionIcon.vue";

const props = withDefaults(
	defineProps<{
		pressed: boolean;
		size?: "sm" | "md" | "lg";
		disabled?: boolean;
		ariaLabel?: string;
	}>(),
	{
		size: "md",
		disabled: false,
		ariaLabel: "切换浅色与深色",
	},
);

const emit = defineEmits<{ change: [next: boolean] }>();

function onToggle(next: boolean | null) {
	if (!props.disabled) emit("change", Boolean(next));
}
</script>

<template>
	<Toggle
		variant="default"
		size="default"
		class="act-theme-track"
		:data-theme-size="size"
		:aria-label="ariaLabel"
		:model-value="pressed"
		:disabled="disabled"
		@update:model-value="onToggle"
	>
		<span class="act-theme-knob" aria-hidden="true">
			<span class="act-theme-icon" :data-shown="!pressed ? 'true' : 'false'">
				<ActionIcon name="sun" />
			</span>
			<span class="act-theme-icon" :data-shown="pressed ? 'true' : 'false'">
				<ActionIcon name="moon" />
			</span>
		</span>
	</Toggle>
</template>
