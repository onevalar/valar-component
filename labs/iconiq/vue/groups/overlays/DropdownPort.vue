<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@valar/vue-ui/dropdown-menu";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
} from "@valar/vue-ui/select";
import { computed } from "vue";
import type { DropdownOptionData } from "../../../groups/overlays/data";

const props = withDefaults(
	defineProps<{
		variant: "select" | "action";
		options: DropdownOptionData[];
		value?: string;
		placeholder?: string;
		disabled?: boolean;
	}>(),
	{
		placeholder: "选择状态",
	},
);

const emit = defineEmits<{
	openChange: [open: boolean];
	valueChange: [value: string];
	action: [value: string];
}>();

const groups = computed(() => Array.from(new Set(props.options.map((o) => o.group))));
const selectItems = computed(() =>
	props.options.map((o) => ({ value: o.value, label: o.label, disabled: o.disabled })),
);

function handleValueChange(next: unknown) {
	if (typeof next === "string" && next) {
		emit("valueChange", next);
	}
}
</script>

<template>
	<div class="iq-ov-dropdown-wrap">
		<Select
			v-if="variant === 'select'"
			:model-value="value"
			:disabled="disabled"
			:placeholder="placeholder"
			:items="selectItems"
			@update:open="(next: boolean) => emit('openChange', next)"
			@update:model-value="handleValueChange"
		>
			<SelectTrigger class="iq-ov-dropdown-trigger">
				<SelectValue :placeholder="placeholder" />
			</SelectTrigger>
			<SelectContent side="bottom" align="start" :side-offset="4">
				<template v-for="(g, gi) in groups" :key="g">
					<SelectSeparator v-if="gi > 0" />
					<SelectGroup>
						<SelectLabel>{{ g }}</SelectLabel>
						<SelectItem
							v-for="opt in options.filter((o) => o.group === g)"
							:key="opt.value"
							:value="opt.value"
							:label="opt.label"
							:disabled="opt.disabled"
						>
							{{ opt.label }}
						</SelectItem>
					</SelectGroup>
				</template>
			</SelectContent>
		</Select>

		<DropdownMenu v-else @update:open="(next: boolean) => emit('openChange', next)">
			<DropdownMenuTrigger as-child>
				<Button variant="outline" class="iq-ov-dropdown-trigger" :disabled="disabled">
					<span>{{ placeholder }}</span>
					<span class="iq-ov-dropdown-chevron" aria-hidden="true">▾</span>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				side="bottom"
				align="start"
				:side-offset="4"
			>
				<template v-for="(g, gi) in groups" :key="g">
					<DropdownMenuSeparator v-if="gi > 0" />
					<DropdownMenuGroup>
						<DropdownMenuLabel>{{ g }}</DropdownMenuLabel>
						<DropdownMenuItem
							v-for="opt in options.filter((o) => o.group === g)"
							:key="opt.value"
							:disabled="opt.disabled"
							:variant="opt.destructive ? 'destructive' : 'default'"
							@select="() => emit('action', opt.value)"
						>
							{{ opt.label }}
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</template>
			</DropdownMenuContent>
		</DropdownMenu>
	</div>
</template>
