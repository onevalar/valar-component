<script setup lang="ts">
import { computed, ref } from "vue";
import {
	Select as ValarSelect,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@valar/vue-ui/select";
import { groupByKey, type SelectOptionItem } from "../../../groups/fields/data";

const props = withDefaults(
	defineProps<{
		options: SelectOptionItem[];
		modelValue?: string;
		defaultValue?: string;
		placeholder?: string;
		disabled?: boolean;
	}>(),
	{
		defaultValue: "",
		placeholder: "选择优先级或状态…",
		disabled: false,
	}
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
}>();

const internal = ref(props.defaultValue);
const value = computed(() => (props.modelValue !== undefined ? props.modelValue : internal.value));
const groups = computed(() => groupByKey(props.options, (o) => o.group));
const selected = computed(() => props.options.find((o) => o.value === value.value));

function handleValueChange(next: unknown) {
	const str = String(next ?? "");
	if (props.modelValue === undefined) internal.value = str;
	emit("update:modelValue", str);
}
</script>

<template>
	<div class="vlf-stage">
		<div class="vlf-anchor">
			<ValarSelect
				:model-value="value"
				:disabled="disabled"
				@update:model-value="handleValueChange"
			>
				<SelectTrigger class="w-full" aria-label="选择优先级或状态">
					<SelectValue :placeholder="placeholder">
						<span v-if="selected" class="vlf-option-row">
							<span v-if="selected.badge" class="vlf-badge">{{ selected.badge }}</span>
							<span>{{ selected.label }}</span>
						</span>
						<template v-else>{{ placeholder }}</template>
					</SelectValue>
				</SelectTrigger>
				<SelectContent>
					<div v-if="groups.length === 0" class="vlf-empty">暂无可选项</div>
					<template v-else>
						<SelectGroup v-for="grp in groups" :key="grp.group ?? 'default'">
							<SelectLabel v-if="grp.group">{{ grp.group }}</SelectLabel>
							<SelectItem
								v-for="opt in grp.items"
								:key="opt.value"
								:value="opt.value"
								:label="opt.value"
							>
								<span class="vlf-option-row">
									<span v-if="opt.badge" class="vlf-badge">{{ opt.badge }}</span>
									<span>{{ opt.label }}</span>
								</span>
							</SelectItem>
						</SelectGroup>
					</template>
				</SelectContent>
			</ValarSelect>
		</div>
	</div>
</template>
