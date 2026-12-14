<script setup lang="ts">
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuTrigger,
} from "@valar/vue-ui/context-menu";
import type { ContextItemData } from "../../../groups/overlays/data";

const props = defineProps<{
	items: ContextItemData[];
}>();

const emit = defineEmits<{
	select: [id: string];
}>();
</script>

<template>
	<ContextMenu>
		<ContextMenuTrigger
			class="iq-ov-zone"
			:tabindex="0"
			aria-label="右键触发区"
			:disabled="!props.items.length"
		>
			<slot />
		</ContextMenuTrigger>
		<ContextMenuContent v-if="props.items.length">
			<template v-for="(item, i) in props.items" :key="item.id">
				<ContextMenuItem
					:disabled="item.disabled"
					:variant="item.destructive ? 'destructive' : 'default'"
					@select="emit('select', item.id)"
				>
					{{ item.label }}
					<ContextMenuShortcut v-if="item.shortcut">{{ item.shortcut }}</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuSeparator v-if="item.separatorAfter && i < props.items.length - 1" />
			</template>
		</ContextMenuContent>
	</ContextMenu>
</template>
