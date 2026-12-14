<script setup lang="ts">
import { getInitials, type TestimonialEntry } from "../../../groups/content/data";

withDefaults(
	defineProps<{
		items: TestimonialEntry[];
		blur?: number;
		dimOpacity?: number;
	}>(),
	{
		blur: 4,
		dimOpacity: 0.25,
	},
);

const emit = defineEmits<{ activeChange: [index: number | null] }>();
</script>

<template>
	<p
		class="vc-wall"
		:style="{ '--vc-test-blur': `${blur}px`, '--vc-test-dim': String(dimOpacity) }"
	>
		<span
			v-for="(item, i) in items"
			:key="item.id"
			class="vc-quote vc-focus"
			:data-tone="i % 2 === 0 ? 'strong' : 'muted'"
			tabindex="0"
			@mouseenter="emit('activeChange', i)"
			@mouseleave="emit('activeChange', null)"
			@focus="emit('activeChange', i)"
			@blur="emit('activeChange', null)"
		>
			<img v-if="item.avatar" alt="" class="vc-avatar-img" :src="item.avatar" />
			<span v-else aria-hidden="true" class="vc-avatar-fallback">{{ getInitials(item.name) }}</span>
			{{ item.quote }}<span class="vc-attrib-anchor"
				><span class="vc-attrib"
					><span class="vc-attrib-name">{{ item.name }}</span
					><span class="vc-attrib-title">{{ item.title }}</span></span
				></span
			>{{ " " }}
		</span>
	</p>
</template>
