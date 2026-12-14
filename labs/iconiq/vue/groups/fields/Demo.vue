<script setup lang="ts">
import { ref } from "vue";
import { Combobox as ValarCombobox } from "@valar/vue-ui/combobox";
import {
	Select as ValarSelect,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@valar/vue-ui/select";
import { Input as ValarInput } from "@valar/vue-ui/input";
import {
	InputOTP as ValarInputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@valar/vue-ui/input-otp";
import { ColorPicker as ValarColorPicker } from "@valar/vue-ui/color-picker";
import {
	Command as ValarCommand,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandShortcut,
} from "@valar/vue-ui/command";
import { demo, disabled, empty, log, reference } from "../../../fixture";
import {
	AUTOCOMPLETE_OPTIONS,
	COLOR_PRESETS,
	COMBOBOX_OPTIONS,
	COMMAND_ITEMS,
	SELECT_OPTIONS,
	getCaseParam,
	groupByKey,
} from "../../../groups/fields/data";
import "../../../groups/fields/fields.css";
import Autocomplete from "./Autocomplete.vue";
import Combobox from "./Combobox.vue";
import Select from "./Select.vue";
import TextInput from "./TextInput.vue";
import OtpInput from "./OtpInput.vue";
import FluidColorPicker from "./FluidColorPicker.vue";
import CommandPalette from "./CommandPalette.vue";

const currentCase = getCaseParam();
const isPassword = currentCase === "password";
const isInvalid = currentCase === "invalid";
const isMask = currentCase === "mask";
const isPopover = currentCase === "popover";
const isOpenDefault = currentCase === "open";
const isCmdEmpty = currentCase === "empty";

const autoRefVal = ref<readonly string[]>([]);
const comboRefVal = ref<readonly string[]>(empty ? [] : ["svelte"]);
const selectRefVal = ref(empty ? "" : "high");
const inputRefVal = ref(isPassword ? "valar-2026" : isInvalid ? "bad@" : "valar-labs");
const otpRefVal = ref(isInvalid ? "120000" : "");
const colorRefVal = ref("#3B82F6");

const autoRefOptions = empty
	? []
	: AUTOCOMPLETE_OPTIONS.map((o) => ({ id: o.value, label: o.label, group: o.group }));
const comboRefOptions = empty
	? []
	: COMBOBOX_OPTIONS.map((o) => ({ id: o.value, label: o.label }));
const selectGroups = empty ? [] : groupByKey(SELECT_OPTIONS, (o) => o.group);
const commandGroups = isCmdEmpty ? [] : groupByKey(COMMAND_ITEMS, (i) => i.group);
</script>

<template>
	<template v-if="reference">
		<div v-if="demo === 'autocomplete'" class="vlf-ref-wrap">
			<ValarCombobox
				label="快速搜索"
				placeholder="选择页面或 Token…"
				:options="autoRefOptions"
				:model-value="autoRefVal"
				:disabled="disabled"
				@update:model-value="
					(v) => {
						autoRefVal = v;
						log('change', v[0] ?? '');
					}
				"
			/>
		</div>

		<div v-else-if="demo === 'combobox'" class="vlf-ref-wrap">
			<ValarCombobox
				label="技术栈"
				placeholder="选择技术栈…"
				:options="comboRefOptions"
				:model-value="comboRefVal"
				:disabled="disabled"
				@update:model-value="
					(v) => {
						comboRefVal = v;
						log('change', v[0] ?? '');
					}
				"
			/>
		</div>

		<div v-else-if="demo === 'select'" class="vlf-ref-wrap">
			<ValarSelect
				:model-value="selectRefVal"
				:disabled="disabled"
				@update:model-value="
					(v) => {
						selectRefVal = String(v ?? '');
						log('change', selectRefVal);
					}
				"
			>
				<SelectTrigger aria-label="选择优先级或状态">
					<SelectValue placeholder="选择优先级或状态…" />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup v-for="g in selectGroups" :key="g.group ?? 'default'">
						<SelectLabel v-if="g.group">{{ g.group }}</SelectLabel>
						<SelectItem v-for="o in g.items" :key="o.value" :value="o.value">
							{{ o.label }}
						</SelectItem>
					</SelectGroup>
				</SelectContent>
			</ValarSelect>
		</div>

		<div v-else-if="demo === 'input'" class="vlf-ref-wrap">
			<ValarInput
				:aria-label="isPassword ? '访问密码' : '项目标识'"
				:type="isPassword ? 'password' : 'text'"
				:disabled="disabled"
				:aria-invalid="isInvalid || undefined"
				:placeholder="isPassword ? '输入密码…' : '输入项目标识…'"
				:model-value="inputRefVal"
				@update:model-value="
					(v) => {
						inputRefVal = String(v ?? '');
						log('change', inputRefVal);
					}
				"
			/>
		</div>

		<div v-else-if="demo === 'input-otp'" class="vlf-ref-wrap" style="align-items: center">
			<ValarInputOTP
				:maxlength="6"
				:model-value="otpRefVal"
				:disabled="disabled"
				@update:model-value="
					(v) => {
						otpRefVal = String(v ?? '');
						log('change', otpRefVal);
					}
				"
				@complete="(v) => log('complete', v)"
			>
				<InputOTPGroup>
					<InputOTPSlot :index="0" />
					<InputOTPSlot :index="1" />
					<InputOTPSlot :index="2" />
				</InputOTPGroup>
				<InputOTPSeparator />
				<InputOTPGroup>
					<InputOTPSlot :index="3" />
					<InputOTPSlot :index="4" />
					<InputOTPSlot :index="5" />
				</InputOTPGroup>
			</ValarInputOTP>
		</div>

		<div v-else-if="demo === 'color-picker'" class="vlf-ref-wrap" style="align-items: center">
			<ValarColorPicker
				label="主题色"
				:model-value="colorRefVal"
				:presets="COLOR_PRESETS"
				alpha
				:disabled="disabled"
				@update:model-value="
					(v) => {
						colorRefVal = v;
						log('change', v);
					}
				"
			/>
		</div>

		<div v-else class="vlf-ref-wrap">
			<ValarCommand>
				<CommandInput placeholder="搜索命令…" />
				<CommandList>
					<CommandEmpty>未找到匹配命令</CommandEmpty>
					<CommandGroup v-for="g in commandGroups" :key="g.group ?? 'default'" :heading="g.group">
						<CommandItem
							v-for="item in g.items"
							:key="item.id"
							:value="item.label"
							:disabled="item.disabled"
							@select="log('select', item.id)"
						>
							<span>{{ item.label }}</span>
							<CommandShortcut v-if="item.shortcut">{{ item.shortcut }}</CommandShortcut>
						</CommandItem>
					</CommandGroup>
				</CommandList>
			</ValarCommand>
		</div>
	</template>

	<template v-else>
		<Autocomplete
			v-if="demo === 'autocomplete'"
			:options="empty ? [] : AUTOCOMPLETE_OPTIONS"
			:disabled="disabled"
			@update:model-value="(v) => log('change', v)"
			@select="(o) => log('select', o.value)"
		/>

		<Combobox
			v-else-if="demo === 'combobox'"
			:options="empty ? [] : COMBOBOX_OPTIONS"
			:default-value="empty ? '' : 'svelte'"
			:disabled="disabled"
			@update:model-value="(v) => log('change', v)"
		/>

		<Select
			v-else-if="demo === 'select'"
			:options="empty ? [] : SELECT_OPTIONS"
			:default-value="empty ? '' : 'high'"
			:disabled="disabled"
			@update:model-value="(v) => log('change', v)"
		/>

		<TextInput
			v-else-if="demo === 'input'"
			:label="isPassword ? '访问密码' : '项目标识'"
			:description="isPassword ? '点击右侧图标切换明文显示' : '支持清除与平滑光标跟踪'"
			:error-message="isInvalid ? '请输入合法的标识（仅字母、数字与连字符）' : undefined"
			:invalid="isInvalid"
			required
			:disabled="disabled"
			:type="isPassword ? 'password' : 'text'"
			:show-clear="!isPassword"
			:show-password-toggle="isPassword"
			:start-text="!isPassword ? '⌕' : undefined"
			:placeholder="isPassword ? '输入密码…' : '输入项目标识…'"
			:default-value="isPassword ? 'valar-2026' : isInvalid ? 'bad@' : 'valar-labs'"
			@update:model-value="(v) => log('change', v)"
		/>

		<OtpInput
			v-else-if="demo === 'input-otp'"
			:mask="isMask"
			:invalid="isInvalid"
			:disabled="disabled"
			:default-value="isInvalid ? '120000' : ''"
			:error-message="isInvalid ? '验证码已过期，请重新输入' : undefined"
			@update:model-value="(v) => log('change', v)"
			@complete="(v) => log('complete', v)"
		/>

		<FluidColorPicker
			v-else-if="demo === 'color-picker'"
			:variant="isPopover ? 'popover' : 'inline'"
			:disabled="disabled"
			@change="(hex, detail) => log('change', hex, detail.oklch)"
			@commit="(hex) => log('commit', hex)"
			@eyedropper-unsupported="log('eyedropper', 'unsupported')"
		/>

		<CommandPalette
			v-else
			:items="isCmdEmpty ? [] : COMMAND_ITEMS"
			:default-open="isOpenDefault"
			@open-change="(o) => log('open', o)"
			@select="(item) => log('select', item.id)"
			@navigate="(href, item) => log('navigate', href, item.id)"
		/>
	</template>
</template>
