<script lang="ts" setup>
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import { RangeCalendarCell, useForwardProps } from "reka-ui";
import type { RangeCalendarCellProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<RangeCalendarCellProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = reactiveOmit(props, "class");

const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
	<RangeCalendarCell
		data-slot="range-calendar-cell"
		:class="
			cn(
				'relative size-(--cell-size) p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([data-selected])]:bg-accent first:[&:has([data-selected])]:rounded-l-(--cell-radius) last:[&:has([data-selected])]:rounded-r-(--cell-radius) [&:has([data-selected][data-selection-end])]:rounded-r-(--cell-radius) [&:has([data-selected][data-selection-start])]:rounded-l-(--cell-radius)',
				props.class
			)
		"
		v-bind="forwardedProps"
	>
		<slot />
	</RangeCalendarCell>
</template>
