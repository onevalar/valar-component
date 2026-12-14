<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { NativeSelect, NativeSelectOption } from "@valar/vue-ui/native-select";
import { RulerSlider } from "@valar/vue-ui/ruler-slider";
import { Toggle } from "@valar/vue-ui/toggle";
import { onMounted, onUnmounted, ref } from "vue";
import NumberDisplay from "./NumberDisplay.vue";
import SelectionToolbar from "./SelectionToolbar.vue";
import WheelPicker from "./WheelPicker.vue";
import {
	demo,
	reference,
	disabled,
	seed,
	options,
	initial,
	ready,
	external,
	log,
	toolbarProps,
	wheelProps,
	rulerProps,
	digitsProps,
} from "../fixture";
import { commands, labels } from "../selection";
const value = ref(seed);
const rolling = ref(false);
const center = ref(seed);
const stop = external((n) => (center.value = value.value = n));
onMounted(ready);
onUnmounted(stop);
</script>
<template>
	<template v-if="reference">
		<div v-if="demo === 'toolbar'" class="actions">
			<Toggle
				v-for="(c, i) in commands"
				:key="c"
				:aria-label="labels[i]"
				:disabled="disabled"
				@update:model-value="(v) => log(c, v)"
				>{{ c[0].toUpperCase() }}</Toggle
			>
		</div>
		<NativeSelect
			v-else-if="demo === 'wheel'"
			aria-label="小时"
			:disabled="disabled || !options.length"
			:default-value="options[initial]?.value"
			@update:model-value="(v) => log('change', v)"
			><NativeSelectOption
				v-for="o in options"
				:key="o.value"
				:disabled="o.disabled"
				:value="o.value"
				>{{ o.label }}</NativeSelectOption
			></NativeSelect
		>
		<RulerSlider v-else v-model="value" v-bind="rulerProps(center)" />
	</template>
	<SelectionToolbar v-else-if="demo === 'toolbar'" v-bind="toolbarProps" />
	<WheelPicker v-else-if="demo === 'wheel'" v-bind="wheelProps" />
	<template v-else>
		<Toggle v-model="rolling" variant="outline">滚动显示</Toggle>
		<NumberDisplay :value="value" :rolling="rolling" v-bind="digitsProps" />
		<div class="actions">
			<Button v-for="n in [-1, 1, 100]" :key="n" variant="outline" @click="value += n"
				>{{ n > 0 ? "+" : "" }}{{ n }}</Button
			>
		</div>
	</template>
</template>
