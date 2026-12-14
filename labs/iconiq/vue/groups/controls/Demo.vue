<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, CheckboxGroup } from "@valar/vue-ui/checkbox";
import { Label } from "@valar/vue-ui/label";
import { RadioGroup, RadioGroupItem } from "@valar/vue-ui/radio-group";
import { Slider } from "@valar/vue-ui/slider";
import { Switch } from "@valar/vue-ui/switch";
import { Toggle } from "@valar/vue-ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@valar/vue-ui/toggle-group";
import { demo, disabled, empty, log, reference } from "../../../fixture";
import {
	caseName,
	checkboxGroupDefaultValue,
	checkboxGroupOptions,
	checkboxLabel,
	isReducedMotion,
	radioOptions,
	ratingDefaultValue,
	ratingMax,
	sliderMarks,
	switchLabel,
	toggleGroupOptions,
} from "../../../groups/controls/data";
import IconiqCheckboxGroup from "./IconiqCheckboxGroup.vue";
import IconiqRadioGroup from "./IconiqRadioGroup.vue";
import IconiqRating from "./IconiqRating.vue";
import IconiqSlider from "./IconiqSlider.vue";
import "../../../groups/controls/controls.css";

const checked = ref(caseName === "checked");
const groupValue = ref<string[]>([...checkboxGroupDefaultValue]);
const radioValue = ref(
	caseName === "second" ? radioOptions[1].value : radioOptions[0].value,
);
const switchValue = ref(false);
const togglePressed = ref(false);
const toggleSheen = ref<0 | 1 | 2>(0);
const toggleGroupMulti = ref<string[]>(["bold"]);
const toggleGroupSingle = ref<string>("bold");
const toggleGroupSheens = ref<Record<string, 1 | 2>>({});
const sliderSingle = ref<number>(40);
const sliderRange = ref<[number, number]>([25, 75]);
const ratingValue = ref<number>(ratingDefaultValue);

const cbgOpts = empty ? [] : checkboxGroupOptions;
const rgOpts = empty ? [] : radioOptions;
const isSingleToggle = caseName === "single";
const isVerticalToggle = caseName === "vertical";
const isRangeSlider = caseName === "range";
const isInvalidSlider = caseName === "invalid";
const isReadonlyRating = caseName === "readonly";

function pulseItemSheen(itemValue: string) {
	if (disabled || isReducedMotion()) return;
	toggleGroupSheens.value = {
		...toggleGroupSheens.value,
		[itemValue]: toggleGroupSheens.value[itemValue] === 1 ? 2 : 1,
	};
}

function handleRefSliderSingle(next: number) {
	sliderSingle.value = next;
	log("change", next);
}

function handleRefSliderRange(next: number[] | undefined) {
	if (!next) return;
	const tuple: [number, number] = [next[0] ?? 0, next[1] ?? 100];
	sliderRange.value = tuple;
	log("change", tuple);
}

function handleAdaptedSliderChange(next: number | [number, number]) {
	if (isRangeSlider && Array.isArray(next)) sliderRange.value = next;
	else if (typeof next === "number") sliderSingle.value = next;
	log("change", next);
}
</script>

<template>
	<div v-if="demo === 'checkbox'" class="vc-stage">
		<div
			:class="reference ? 'vc-ref-row' : 'vc-ref-row vc-checkbox-fx'"
			:data-checked="reference ? undefined : checked ? 'true' : 'false'"
		>
			<Checkbox
				:id="reference ? 'ref-checkbox' : 'valar-checkbox'"
				:model-value="checked"
				@update:model-value="
					(next) => {
						const b = Boolean(next);
						checked = b;
						log('change', b);
					}
				"
			/>
			<Label :for="reference ? 'ref-checkbox' : 'valar-checkbox'">{{ checkboxLabel }}</Label>
		</div>
	</div>

	<div v-else-if="demo === 'checkbox-group'" class="vc-stage vc-stage--stretch">
		<template v-if="reference">
			<p v-if="cbgOpts.length === 0" class="vc-empty">暂无可选项</p>
			<CheckboxGroup
				v-else
				class="vc-ref-stack"
				:model-value="groupValue"
				@update:model-value="
					(next) => {
						groupValue = next;
						log('change', next);
					}
				"
			>
				<div v-for="opt in cbgOpts" :key="opt.value" class="vc-ref-item">
					<Checkbox :id="`ref-cbg-${opt.value}`" :value="opt.value" :disabled="opt.disabled" />
					<div class="vc-ref-meta">
						<Label :for="`ref-cbg-${opt.value}`">{{ opt.label }}</Label>
						<span v-if="opt.description" class="vc-ref-desc">{{ opt.description }}</span>
					</div>
				</div>
			</CheckboxGroup>
		</template>
		<IconiqCheckboxGroup
			v-else
			:options="cbgOpts"
			v-model="groupValue"
			:max-visible="caseName === 'collapsed' ? 3 : undefined"
			@change="(next) => log('change', next)"
		/>
	</div>

	<div v-else-if="demo === 'radiogroup'" class="vc-stage vc-stage--stretch">
		<template v-if="reference">
			<p v-if="rgOpts.length === 0" class="vc-empty">暂无可选项</p>
			<RadioGroup
				v-else
				class="vc-ref-stack"
				:model-value="radioValue"
				@update:model-value="
					(next) => {
						radioValue = String(next);
						log('change', radioValue);
					}
				"
			>
				<div v-for="opt in rgOpts" :key="opt.value" class="vc-ref-item">
					<RadioGroupItem :id="`ref-rg-${opt.value}`" :value="opt.value" />
					<div class="vc-ref-meta">
						<Label :for="`ref-rg-${opt.value}`">{{ opt.label }}</Label>
						<span v-if="opt.description" class="vc-ref-desc">{{ opt.description }}</span>
					</div>
				</div>
			</RadioGroup>
		</template>
		<IconiqRadioGroup
			v-else
			aria-label="同步方式"
			:options="rgOpts"
			v-model="radioValue"
			name="sync-mode"
			@change="(next) => log('change', next)"
		/>
	</div>

	<div v-else-if="demo === 'switch'" class="vc-stage">
		<div class="vc-ref-row" :class="{ 'vc-press': !reference }">
			<Label v-if="caseName === 'left'" for="ref-switch">{{ switchLabel }}</Label>
			<Switch
				id="ref-switch"
				:model-value="switchValue"
				:disabled="disabled"
				@update:model-value="
					(next) => {
						switchValue = Boolean(next);
						log('change', switchValue);
					}
				"
			/>
			<Label v-if="caseName !== 'left'" for="ref-switch">{{ switchLabel }}</Label>
		</div>
	</div>

	<div v-else-if="demo === 'toggle'" class="vc-stage">
		<Toggle
			v-if="reference"
			aria-label="加粗"
			:variant="caseName === 'outline' ? 'outline' : 'default'"
			:disabled="disabled"
			:model-value="togglePressed"
			@update:model-value="
				(next) => {
					togglePressed = Boolean(next);
					log('change', togglePressed);
				}
			"
		>
			<span>B</span>
			<span>加粗</span>
		</Toggle>
		<Toggle
			v-else
			aria-label="加粗"
			:variant="caseName === 'outline' ? 'outline' : 'default'"
			:disabled="disabled"
			class="vc-toggle-fx"
			:data-sheen="toggleSheen || undefined"
			:model-value="togglePressed"
			@update:model-value="
				(next) => {
					togglePressed = Boolean(next);
					if (!isReducedMotion()) toggleSheen = toggleSheen === 1 ? 2 : 1;
					log('change', togglePressed);
				}
			"
		>
			<span class="vc-toggle-sheen" aria-hidden="true" />
			<span class="vc-toggle-content">
				<span>B</span>
				<span>加粗</span>
			</span>
		</Toggle>
	</div>

	<div v-else-if="demo === 'togglegroup'" class="vc-stage">
		<ToggleGroup
			v-if="isSingleToggle"
			type="single"
			:aria-label="reference ? undefined : '文字样式'"
			variant="outline"
			:spacing="0"
			:orientation="isVerticalToggle ? 'vertical' : 'horizontal'"
			:disabled="disabled"
			:model-value="toggleGroupSingle"
			@update:model-value="
				(next) => {
					const v = String(next ?? '');
					toggleGroupSingle = v;
					log('change', v ? [v] : []);
				}
			"
		>
			<template v-if="reference">
				<ToggleGroupItem
					v-for="opt in toggleGroupOptions"
					:key="opt.value"
					:value="opt.value"
					:aria-label="opt.label"
				>
					{{ opt.short }}
				</ToggleGroupItem>
			</template>
			<template v-else>
				<ToggleGroupItem
					v-for="opt in toggleGroupOptions"
					:key="opt.value"
					:value="opt.value"
					:aria-label="opt.label"
					class="vc-toggle-fx"
					:data-sheen="toggleGroupSheens[opt.value]"
					@click="pulseItemSheen(opt.value)"
				>
					<span class="vc-toggle-sheen" aria-hidden="true" />
					<span class="vc-toggle-content">{{ opt.short }}</span>
				</ToggleGroupItem>
			</template>
		</ToggleGroup>
		<ToggleGroup
			v-else
			type="multiple"
			:aria-label="reference ? undefined : '文字样式'"
			variant="outline"
			:spacing="0"
			:orientation="isVerticalToggle ? 'vertical' : 'horizontal'"
			:disabled="disabled"
			:model-value="toggleGroupMulti"
			@update:model-value="
				(next) => {
					const arr = Array.isArray(next) ? next.map(String) : [];
					toggleGroupMulti = arr;
					log('change', arr);
				}
			"
		>
			<template v-if="reference">
				<ToggleGroupItem
					v-for="opt in toggleGroupOptions"
					:key="opt.value"
					:value="opt.value"
					:aria-label="opt.label"
				>
					{{ opt.short }}
				</ToggleGroupItem>
			</template>
			<template v-else>
				<ToggleGroupItem
					v-for="opt in toggleGroupOptions"
					:key="opt.value"
					:value="opt.value"
					:aria-label="opt.label"
					class="vc-toggle-fx"
					:data-sheen="toggleGroupSheens[opt.value]"
					@click="pulseItemSheen(opt.value)"
				>
					<span class="vc-toggle-sheen" aria-hidden="true" />
					<span class="vc-toggle-content">{{ opt.short }}</span>
				</ToggleGroupItem>
			</template>
		</ToggleGroup>
	</div>

	<div v-else-if="demo === 'slider'" class="vc-stage vc-stage--stretch">
		<div v-if="reference" class="vc-ref-slider-wrap">
			<div class="vc-ref-slider-head">
				<span>{{ isRangeSlider ? "预算区间" : "输出音量" }}</span>
				<span>{{ isRangeSlider ? `${sliderRange[0]}% – ${sliderRange[1]}%` : `${sliderSingle}%` }}</span>
			</div>
			<Slider
				v-if="isRangeSlider"
				type="multiple"
				:min="0"
				:max="100"
				:step="5"
				:disabled="disabled"
				:model-value="sliderRange"
				@update:model-value="handleRefSliderRange"
				@value-commit="(next) => log('commit', next)"
			/>
			<Slider
				v-else
				type="single"
				:min="0"
				:max="100"
				:step="5"
				:disabled="disabled"
				:model-value="sliderSingle"
				@update:model-value="handleRefSliderSingle"
				@value-commit="(next) => log('commit', next)"
			/>
		</div>
		<IconiqSlider
			v-else
			:label="isRangeSlider ? '预算区间' : '输出音量'"
			:min="0"
			:max="100"
			:step="5"
			:range="isRangeSlider"
			:model-value="isRangeSlider ? sliderRange : sliderSingle"
			show-value
			:format-value="(n) => `${n}%`"
			:marks="sliderMarks"
			marks-interactive
			:disabled="disabled"
			:invalid="isInvalidSlider"
			:name="isRangeSlider ? 'budget' : 'volume'"
			:description="isInvalidSlider ? '' : '支持拖动、点击刻度与键盘方向键'"
			:error-message="isInvalidSlider ? '音量低于推荐阈值' : ''"
			@change="handleAdaptedSliderChange"
			@value-commit="(next) => log('commit', next)"
		/>
	</div>

	<div v-else class="vc-stage">
		<template v-if="reference">
			<RadioGroup
				class="vc-ref-row"
				:disabled="isReadonlyRating"
				:model-value="String(ratingValue)"
				@update:model-value="
					(next) => {
						ratingValue = Number(next);
						log('change', ratingValue);
					}
				"
			>
				<div v-for="star in ratingMax" :key="star" class="vc-ref-row">
					<RadioGroupItem :id="`ref-rate-${star}`" :value="String(star)" />
					<Label :for="`ref-rate-${star}`">{{ star }}★</Label>
				</div>
			</RadioGroup>
			<p class="vc-rating-caption">当前评分：{{ ratingValue }} / {{ ratingMax }}</p>
		</template>
		<template v-else>
			<IconiqRating
				v-model="ratingValue"
				:max="ratingMax"
				:read-only="isReadonlyRating"
				@value-change="(next) => log('change', next)"
			/>
			<p class="vc-rating-caption">当前评分：{{ ratingValue }} / {{ ratingMax }}</p>
		</template>
	</div>
</template>
