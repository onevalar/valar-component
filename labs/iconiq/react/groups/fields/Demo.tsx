import { useState } from "react";
import { Combobox as ValarCombobox } from "@valar/react-ui/combobox";
import {
	Select as ValarSelect,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@valar/react-ui/select";
import { Input as ValarInput } from "@valar/react-ui/input";
import {
	InputOTP as ValarInputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@valar/react-ui/input-otp";
import { ColorPicker as ValarColorPicker } from "@valar/react-ui/color-picker";
import {
	Command as ValarCommand,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandShortcut,
} from "@valar/react-ui/command";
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
import { Autocomplete } from "./Autocomplete";
import { Combobox } from "./Combobox";
import { Select } from "./Select";
import { TextInput } from "./TextInput";
import { OtpInput } from "./OtpInput";
import { FluidColorPicker } from "./FluidColorPicker";
import { CommandPalette } from "./CommandPalette";

function ReferenceDemo() {
	const currentCase = getCaseParam();
	const [comboVal, setComboVal] = useState<readonly string[]>(empty ? [] : ["svelte"]);
	const [autoVal, setAutoVal] = useState<readonly string[]>([]);
	const [selectVal, setSelectVal] = useState(empty ? "" : "high");
	const [inputVal, setInputVal] = useState(
		currentCase === "password" ? "valar-2026" : currentCase === "invalid" ? "bad@" : "valar-labs"
	);
	const [otpVal, setOtpVal] = useState(currentCase === "invalid" ? "120000" : "");
	const [colorVal, setColorVal] = useState("#3B82F6");

	if (demo === "autocomplete") {
		const opts = empty
			? []
			: AUTOCOMPLETE_OPTIONS.map((o) => ({ id: o.value, label: o.label, group: o.group }));
		return (
			<div className="vlf-ref-wrap">
				<ValarCombobox
					label="快速搜索"
					placeholder="选择页面或 Token…"
					options={opts}
					value={autoVal}
					disabled={disabled}
					onValueChange={(next) => {
						setAutoVal(next);
						log("change", next[0] ?? "");
					}}
				/>
			</div>
		);
	}

	if (demo === "combobox") {
		const opts = empty
			? []
			: COMBOBOX_OPTIONS.map((o) => ({ id: o.value, label: o.label }));
		return (
			<div className="vlf-ref-wrap">
				<ValarCombobox
					label="技术栈"
					placeholder="选择技术栈…"
					options={opts}
					value={comboVal}
					disabled={disabled}
					onValueChange={(next) => {
						setComboVal(next);
						log("change", next[0] ?? "");
					}}
				/>
			</div>
		);
	}

	if (demo === "select") {
		const groups = empty ? [] : groupByKey(SELECT_OPTIONS, (o) => o.group);
		return (
			<div className="vlf-ref-wrap">
				<ValarSelect
					value={selectVal}
					disabled={disabled}
					onValueChange={(next) => {
						setSelectVal(next);
						log("change", next);
					}}
				>
					<SelectTrigger aria-label="选择优先级或状态">
						<SelectValue placeholder="选择优先级或状态…" />
					</SelectTrigger>
					<SelectContent>
						{groups.map((g) => (
							<SelectGroup key={g.group ?? "default"}>
								{g.group ? <SelectLabel>{g.group}</SelectLabel> : null}
								{g.items.map((o) => (
									<SelectItem key={o.value} value={o.value}>
										{o.label}
									</SelectItem>
								))}
							</SelectGroup>
						))}
					</SelectContent>
				</ValarSelect>
			</div>
		);
	}

	if (demo === "input") {
		const isPassword = currentCase === "password";
		const isInvalid = currentCase === "invalid";
		return (
			<div className="vlf-ref-wrap">
				<ValarInput
					aria-label={isPassword ? "访问密码" : "项目标识"}
					type={isPassword ? "password" : "text"}
					disabled={disabled}
					aria-invalid={isInvalid || undefined}
					placeholder={isPassword ? "输入密码…" : "输入项目标识…"}
					value={inputVal}
					onChange={(e) => {
						setInputVal(e.target.value);
						log("change", e.target.value);
					}}
				/>
			</div>
		);
	}

	if (demo === "input-otp") {
		return (
			<div className="vlf-ref-wrap" style={{ alignItems: "center" }}>
				<ValarInputOTP
					maxLength={6}
					value={otpVal}
					disabled={disabled}
					onValueChange={(next) => {
						setOtpVal(next);
						log("change", next);
					}}
					onComplete={(next) => log("complete", next)}
				>
					<InputOTPGroup>
						<InputOTPSlot index={0} />
						<InputOTPSlot index={1} />
						<InputOTPSlot index={2} />
					</InputOTPGroup>
					<InputOTPSeparator />
					<InputOTPGroup>
						<InputOTPSlot index={3} />
						<InputOTPSlot index={4} />
						<InputOTPSlot index={5} />
					</InputOTPGroup>
				</ValarInputOTP>
			</div>
		);
	}

	if (demo === "color-picker") {
		return (
			<div className="vlf-ref-wrap" style={{ alignItems: "center" }}>
				<ValarColorPicker
					label="主题色"
					value={colorVal}
					presets={COLOR_PRESETS}
					alpha
					disabled={disabled}
					onValueChange={(next) => {
						setColorVal(next);
						log("change", next);
					}}
				/>
			</div>
		);
	}

	const groups = currentCase === "empty" ? [] : groupByKey(COMMAND_ITEMS, (i) => i.group);
	return (
		<div className="vlf-ref-wrap">
			<ValarCommand>
				<CommandInput placeholder="搜索命令…" />
				<CommandList>
					<CommandEmpty>未找到匹配命令</CommandEmpty>
					{groups.map((g) => (
						<CommandGroup key={g.group ?? "default"} heading={g.group}>
							{g.items.map((item) => (
								<CommandItem
									key={item.id}
									disabled={item.disabled}
									onSelect={() => log("select", item.id)}
								>
									<span>{item.label}</span>
									{item.shortcut ? <CommandShortcut>{item.shortcut}</CommandShortcut> : null}
								</CommandItem>
							))}
						</CommandGroup>
					))}
				</CommandList>
			</ValarCommand>
		</div>
	);
}

export default function FieldsReactDemo() {
	const currentCase = getCaseParam();
	if (reference) return <ReferenceDemo />;

	if (demo === "autocomplete") {
		return (
			<Autocomplete
				options={empty ? [] : AUTOCOMPLETE_OPTIONS}
				disabled={disabled}
				onValueChange={(v) => log("change", v)}
				onSelect={(o) => log("select", o.value)}
			/>
		);
	}

	if (demo === "combobox") {
		return (
			<Combobox
				options={empty ? [] : COMBOBOX_OPTIONS}
				defaultValue={empty ? "" : "svelte"}
				disabled={disabled}
				onChange={(v) => log("change", v)}
			/>
		);
	}

	if (demo === "select") {
		return (
			<Select
				options={empty ? [] : SELECT_OPTIONS}
				defaultValue={empty ? "" : "high"}
				disabled={disabled}
				onChange={(v) => log("change", v)}
			/>
		);
	}

	if (demo === "input") {
		const isPassword = currentCase === "password";
		const isInvalid = currentCase === "invalid";
		return (
			<TextInput
				label={isPassword ? "访问密码" : "项目标识"}
				description={isPassword ? "点击右侧图标切换明文显示" : "支持清除与平滑光标跟踪"}
				errorMessage={isInvalid ? "请输入合法的标识（仅字母、数字与连字符）" : undefined}
				invalid={isInvalid}
				required
				disabled={disabled}
				type={isPassword ? "password" : "text"}
				showClear={!isPassword}
				showPasswordToggle={isPassword}
				startText={!isPassword ? "⌕" : undefined}
				placeholder={isPassword ? "输入密码…" : "输入项目标识…"}
				defaultValue={isPassword ? "valar-2026" : isInvalid ? "bad@" : "valar-labs"}
				onValueChange={(v) => log("change", v)}
			/>
		);
	}

	if (demo === "input-otp") {
		const isMask = currentCase === "mask";
		const isInvalid = currentCase === "invalid";
		return (
			<OtpInput
				mask={isMask}
				invalid={isInvalid}
				disabled={disabled}
				defaultValue={isInvalid ? "120000" : ""}
				errorMessage={isInvalid ? "验证码已过期，请重新输入" : undefined}
				onValueChange={(v) => log("change", v)}
				onValueComplete={(v) => log("complete", v)}
			/>
		);
	}

	if (demo === "color-picker") {
		return (
			<FluidColorPicker
				variant={currentCase === "popover" ? "popover" : "inline"}
				disabled={disabled}
				onChange={(hex, detail) => log("change", hex, detail.oklch)}
				onValueCommit={(hex) => log("commit", hex)}
				onEyedropperUnsupported={() => log("eyedropper", "unsupported")}
			/>
		);
	}

	return (
		<CommandPalette
			items={currentCase === "empty" ? [] : COMMAND_ITEMS}
			defaultOpen={currentCase === "open"}
			onOpenChange={(o) => log("open", o)}
			onSelect={(item) => log("select", item.id)}
			onNavigate={(href, item) => log("navigate", href, item.id)}
		/>
	);
}
