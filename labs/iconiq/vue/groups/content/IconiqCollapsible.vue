<script setup lang="ts">
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@valar/vue-ui/collapsible";
import { ref } from "vue";

const props = withDefaults(
	defineProps<{
		title: string;
		defaultOpen?: boolean;
		disabled?: boolean;
	}>(),
	{
		defaultOpen: false,
		disabled: false,
	},
);

const emit = defineEmits<{ openChange: [open: boolean] }>();

const open = ref(props.defaultOpen);

function handleOpenChange(next: boolean) {
	open.value = next;
	emit("openChange", next);
}
</script>

<template>
	<Collapsible
		class="vc-col"
		:default-open="defaultOpen"
		:disabled="disabled"
		@update:open="handleOpenChange"
	>
		<CollapsibleTrigger class="vc-col-trigger vc-focus">
			<span>{{ title }}</span>
			<svg
				aria-hidden="true"
				class="vc-col-chevron"
				fill="none"
				stroke="currentColor"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				viewBox="0 0 24 24"
			>
				<path d="m6 9 6 6 6-6" />
			</svg>
		</CollapsibleTrigger>
		<CollapsibleContent class="vc-col-panel" force-mount>
			<div class="vc-col-inner" :inert="!open || undefined">
				<div class="vc-col-body">
					<slot />
				</div>
			</div>
		</CollapsibleContent>
	</Collapsible>
</template>
