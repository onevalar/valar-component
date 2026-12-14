<script lang="ts">
	import { Combobox as ValarCombobox } from "@valar/svelte-ui/combobox";
	import {
		Select as ValarSelect,
		SelectContent,
		SelectGroup,
		SelectGroupHeading,
		SelectItem,
		SelectTrigger,
		SelectValue,
	} from "@valar/svelte-ui/select";
	import { Input as ValarInput } from "@valar/svelte-ui/input";
	import {
		InputOTP as ValarInputOTP,
		InputOTPGroup,
		InputOTPSeparator,
		InputOTPSlot,
	} from "@valar/svelte-ui/input-otp";
	import { ColorPicker as ValarColorPicker } from "@valar/svelte-ui/color-picker";
	import {
		Command as ValarCommand,
		CommandEmpty,
		CommandGroup,
		CommandInput,
		CommandItem,
		CommandList,
		CommandShortcut,
	} from "@valar/svelte-ui/command";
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
	import Autocomplete from "./Autocomplete.svelte";
	import Combobox from "./Combobox.svelte";
	import Select from "./Select.svelte";
	import TextInput from "./TextInput.svelte";
	import OtpInput from "./OtpInput.svelte";
	import FluidColorPicker from "./FluidColorPicker.svelte";
	import CommandPalette from "./CommandPalette.svelte";

	const currentCase = getCaseParam();
	const isPassword = currentCase === "password";
	const isInvalid = currentCase === "invalid";
	const isMask = currentCase === "mask";
	const isPopover = currentCase === "popover";
	const isOpenDefault = currentCase === "open";
	const isCmdEmpty = currentCase === "empty";

	let autoRefVal = $state<readonly string[]>([]);
	let comboRefVal = $state<readonly string[]>(empty ? [] : ["svelte"]);
	let selectRefVal = $state(empty ? "" : "high");
	let inputRefVal = $state(isPassword ? "valar-2026" : isInvalid ? "bad@" : "valar-labs");
	let otpRefVal = $state(isInvalid ? "120000" : "");
	let colorRefVal = $state("#3B82F6");

	const autoRefOptions = empty
		? []
		: AUTOCOMPLETE_OPTIONS.map((o) => ({ id: o.value, label: o.label, group: o.group }));
	const comboRefOptions = empty
		? []
		: COMBOBOX_OPTIONS.map((o) => ({ id: o.value, label: o.label }));
	const selectGroups = empty ? [] : groupByKey(SELECT_OPTIONS, (o) => o.group);
	const commandGroups = isCmdEmpty ? [] : groupByKey(COMMAND_ITEMS, (i) => i.group);
</script>

{#if reference}
	{#if demo === "autocomplete"}
		<div class="vlf-ref-wrap">
			<ValarCombobox
				label="快速搜索"
				placeholder="选择页面或 Token…"
				options={autoRefOptions}
				bind:value={autoRefVal}
				{disabled}
				onSelect={(id) => log("change", id)}
			/>
		</div>
	{:else if demo === "combobox"}
		<div class="vlf-ref-wrap">
			<ValarCombobox
				label="技术栈"
				placeholder="选择技术栈…"
				options={comboRefOptions}
				bind:value={comboRefVal}
				{disabled}
				onSelect={(id) => log("change", id)}
			/>
		</div>
	{:else if demo === "select"}
		<div class="vlf-ref-wrap">
			<ValarSelect
				type="single"
				bind:value={selectRefVal}
				{disabled}
				onValueChange={(v) => log("change", v)}
			>
				<SelectTrigger aria-label="选择优先级或状态">
					<SelectValue placeholder="选择优先级或状态…" />
				</SelectTrigger>
				<SelectContent>
					{#each selectGroups as g (g.group ?? "default")}
						<SelectGroup>
							{#if g.group}
								<SelectGroupHeading>{g.group}</SelectGroupHeading>
							{/if}
							{#each g.items as o (o.value)}
								<SelectItem value={o.value} label={o.label}>{o.label}</SelectItem>
							{/each}
						</SelectGroup>
					{/each}
				</SelectContent>
			</ValarSelect>
		</div>
	{:else if demo === "input"}
		<div class="vlf-ref-wrap">
			<ValarInput
				aria-label={isPassword ? "访问密码" : "项目标识"}
				type={isPassword ? "password" : "text"}
				{disabled}
				aria-invalid={isInvalid || undefined}
				placeholder={isPassword ? "输入密码…" : "输入项目标识…"}
				bind:value={inputRefVal}
				oninput={() => log("change", inputRefVal)}
			/>
		</div>
	{:else if demo === "input-otp"}
		<div class="vlf-ref-wrap" style="align-items: center">
			<ValarInputOTP
				maxlength={6}
				bind:value={otpRefVal}
				{disabled}
				onValueChange={(v) => log("change", v)}
				onComplete={(v) => log("complete", v)}
			>
				{#snippet children({ cells })}
					<InputOTPGroup>
						{#each cells.slice(0, 3) as cell (cell)}
							<InputOTPSlot {cell} />
						{/each}
					</InputOTPGroup>
					<InputOTPSeparator />
					<InputOTPGroup>
						{#each cells.slice(3, 6) as cell (cell)}
							<InputOTPSlot {cell} />
						{/each}
					</InputOTPGroup>
				{/snippet}
			</ValarInputOTP>
		</div>
	{:else if demo === "color-picker"}
		<div class="vlf-ref-wrap" style="align-items: center">
			<ValarColorPicker
				label="主题色"
				bind:value={colorRefVal}
				presets={COLOR_PRESETS}
				alpha
				{disabled}
				onValueChange={(v) => log("change", v)}
			/>
		</div>
	{:else}
		<div class="vlf-ref-wrap">
			<ValarCommand>
				<CommandInput placeholder="搜索命令…" />
				<CommandList>
					<CommandEmpty>未找到匹配命令</CommandEmpty>
					{#each commandGroups as g (g.group ?? "default")}
						<CommandGroup heading={g.group}>
							{#each g.items as item (item.id)}
								<CommandItem
									disabled={item.disabled}
									onSelect={() => log("select", item.id)}
								>
									<span>{item.label}</span>
									{#if item.shortcut}
										<CommandShortcut>{item.shortcut}</CommandShortcut>
									{/if}
								</CommandItem>
							{/each}
						</CommandGroup>
					{/each}
				</CommandList>
			</ValarCommand>
		</div>
	{/if}
{:else if demo === "autocomplete"}
	<Autocomplete
		options={empty ? [] : AUTOCOMPLETE_OPTIONS}
		{disabled}
		onValueChange={(v) => log("change", v)}
		onSelect={(o) => log("select", o.value)}
	/>
{:else if demo === "combobox"}
	<Combobox
		options={empty ? [] : COMBOBOX_OPTIONS}
		value={empty ? "" : "svelte"}
		{disabled}
		onChange={(v) => log("change", v)}
	/>
{:else if demo === "select"}
	<Select
		options={empty ? [] : SELECT_OPTIONS}
		value={empty ? "" : "high"}
		{disabled}
		onChange={(v) => log("change", v)}
	/>
{:else if demo === "input"}
	<TextInput
		label={isPassword ? "访问密码" : "项目标识"}
		description={isPassword ? "点击右侧图标切换明文显示" : "支持清除与平滑光标跟踪"}
		errorMessage={isInvalid ? "请输入合法的标识（仅字母、数字与连字符）" : undefined}
		invalid={isInvalid}
		required
		{disabled}
		type={isPassword ? "password" : "text"}
		showClear={!isPassword}
		showPasswordToggle={isPassword}
		startText={!isPassword ? "⌕" : undefined}
		placeholder={isPassword ? "输入密码…" : "输入项目标识…"}
		value={isPassword ? "valar-2026" : isInvalid ? "bad@" : "valar-labs"}
		onValueChange={(v) => log("change", v)}
	/>
{:else if demo === "input-otp"}
	<OtpInput
		mask={isMask}
		invalid={isInvalid}
		{disabled}
		value={isInvalid ? "120000" : ""}
		errorMessage={isInvalid ? "验证码已过期，请重新输入" : undefined}
		onValueChange={(v) => log("change", v)}
		onValueComplete={(v) => log("complete", v)}
	/>
{:else if demo === "color-picker"}
	<FluidColorPicker
		variant={isPopover ? "popover" : "inline"}
		{disabled}
		onChange={(hex, detail) => log("change", hex, detail.oklch)}
		onValueCommit={(hex) => log("commit", hex)}
		onEyedropperUnsupported={() => log("eyedropper", "unsupported")}
	/>
{:else}
	<CommandPalette
		items={isCmdEmpty ? [] : COMMAND_ITEMS}
		defaultOpen={isOpenDefault}
		onOpenChange={(o) => log("open", o)}
		onSelect={(item) => log("select", item.id)}
		onNavigate={(href, item) => log("navigate", href, item.id)}
	/>
{/if}
