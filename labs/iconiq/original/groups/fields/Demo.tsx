import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
	Autocomplete,
	AutocompleteCollection,
	AutocompleteContent,
	AutocompleteEmpty,
	AutocompleteGroup,
	AutocompleteInput,
	AutocompleteItem,
	AutocompleteLabel,
	AutocompleteList,
	AutocompleteStatus,
} from "../../registry/b-autocomplete";
import { Combobox } from "../../registry/combobox";
import { Select } from "../../registry/select";
import { Input } from "../../registry/input";
import { OTP, OTPSlots } from "../../registry/input-otp";
import { ColorPicker } from "../../registry/color-picker";
import { CommandPalette, type CommandMenuGroupDef } from "../../registry/command-palette";
import { demo, disabled, empty, log } from "../../../fixture";
import {
	ASYNC_COMMAND_RESULTS,
	AUTOCOMPLETE_OPTIONS,
	COLOR_PRESETS,
	COMBOBOX_OPTIONS,
	COMMAND_ITEMS,
	SELECT_OPTIONS,
	getCaseParam,
	groupByKey,
	matchesFuzzyQuery,
	type AutocompleteOption,
} from "../../../groups/fields/data";

function OriginalAutocomplete() {
	const [value, setValue] = useState("");
	const grouped = useMemo(() => {
		if (empty) return [];
		return groupByKey(AUTOCOMPLETE_OPTIONS, (o) => o.group).map((g) => ({
			value: g.group ?? "",
			items: g.items,
		}));
	}, []);

	return (
		<div style={{ width: "100%", maxWidth: 320 }}>
			<Autocomplete
				items={grouped}
				value={value}
				disabled={disabled}
				onValueChange={(next) => {
					setValue(next);
					log("change", next);
				}}
				itemToStringValue={(item: AutocompleteOption) => item.label}
			>
				<AutocompleteInput
					label="快速搜索"
					placeholder="输入页面或 Token 名称…"
					showClear
					showTrigger
					disabled={disabled}
				/>
				<AutocompleteContent>
					<AutocompleteEmpty>没有匹配项</AutocompleteEmpty>
					<AutocompleteList>
						{(group: { value: string; items: AutocompleteOption[] }) => (
							<AutocompleteGroup key={group.value} items={group.items}>
								<AutocompleteLabel>{group.value}</AutocompleteLabel>
								<AutocompleteCollection>
									{(item: AutocompleteOption) => (
										<AutocompleteItem
											key={item.value}
											value={item}
											description={item.hint}
											onClick={() => log("select", item.value)}
										>
											{item.label}
										</AutocompleteItem>
									)}
								</AutocompleteCollection>
							</AutocompleteGroup>
						)}
					</AutocompleteList>
					<AutocompleteStatus>
						{empty ? "0 项可用" : `共 ${AUTOCOMPLETE_OPTIONS.length} 项`}
					</AutocompleteStatus>
				</AutocompleteContent>
			</Autocomplete>
		</div>
	);
}

function OriginalCombobox() {
	const [value, setValue] = useState(empty ? "" : "svelte");
	return (
		<div style={{ width: "100%", maxWidth: 320 }}>
			<Combobox
				options={empty ? [] : COMBOBOX_OPTIONS}
				value={value}
				disabled={disabled}
				clearable
				openOnFocus
				placeholder="选择或搜索技术栈…"
				emptyMessage="没有匹配的框架"
				onChange={(next) => {
					setValue(next);
					log("change", next);
				}}
			/>
		</div>
	);
}

function OriginalSelect() {
	const [value, setValue] = useState(empty ? "" : "high");
	const options = useMemo(
		() =>
			empty
				? []
				: SELECT_OPTIONS.map((o) => ({
						value: o.value,
						label: o.label,
						group: o.group,
						icon: o.badge ? (
							<span style={{ fontSize: 10, opacity: 0.7, fontFamily: "monospace" }}>
								{o.badge}
							</span>
						) : undefined,
					})),
		[]
	);

	// Note: Iconiq select.tsx has no disabled prop; block interaction on wrapper when disabled.
	return (
		<div
			style={{
				width: "100%",
				maxWidth: 320,
				opacity: disabled ? 0.5 : 1,
				pointerEvents: disabled ? "none" : "auto",
			}}
			aria-disabled={disabled || undefined}
		>
			<Select
				options={options}
				value={value}
				placeholder="选择优先级或状态…"
				onChange={(next) => {
					setValue(next);
					log("change", next);
				}}
			/>
		</div>
	);
}

function OriginalInput() {
	const currentCase = getCaseParam();
	const isPassword = currentCase === "password";
	const isInvalid = currentCase === "invalid";
	const [value, setValue] = useState(
		isPassword ? "valar-2026" : isInvalid ? "bad@" : "valar-labs"
	);

	return (
		<div style={{ width: "100%", maxWidth: 320 }}>
			<Input
				label={isPassword ? "访问密码" : "项目标识"}
				description={isPassword ? "点击右侧图标切换明文显示" : "支持清除与平滑光标跟踪"}
				errorMessage={isInvalid ? "请输入合法的标识（仅字母、数字与连字符）" : undefined}
				invalid={isInvalid}
				required
				disabled={disabled}
				type={isPassword ? "password" : "text"}
				showClear={!isPassword}
				showPasswordToggle={isPassword}
				startAdornment={!isPassword ? <Search className="size-3.5" /> : undefined}
				placeholder={isPassword ? "输入密码…" : "输入项目标识…"}
				value={value}
				onValueChange={(next) => {
					setValue(next);
					log("change", next);
				}}
			/>
		</div>
	);
}

function OriginalInputOtp() {
	const currentCase = getCaseParam();
	const isMask = currentCase === "mask";
	const isInvalid = currentCase === "invalid";
	const [value, setValue] = useState(isInvalid ? "120000" : "");

	return (
		<div style={{ width: "100%", maxWidth: 320, display: "flex", justifyContent: "center" }}>
			<OTP
				length={6}
				value={value}
				mask={isMask}
				invalid={isInvalid}
				disabled={disabled}
				label="安全验证码"
				description="输入或粘贴 6 位数字"
				errorMessage={isInvalid ? "验证码已过期，请重新输入" : undefined}
				onValueChange={(next) => {
					setValue(next);
					log("change", next);
				}}
				onValueComplete={(code) => {
					log("complete", code);
				}}
			>
				<OTPSlots separatorAfter={3} placeholder="·" />
			</OTP>
		</div>
	);
}

function OriginalColorPicker() {
	const currentCase = getCaseParam();
	const isPopover = currentCase === "popover";
	const [color, setColor] = useState("#3B82F6");

	return (
		<div style={{ width: "100%", maxWidth: 300, display: "flex", justifyContent: "center" }}>
			<ColorPicker
				aria-label="主题色选择"
				value={color}
				variant={isPopover ? "popover" : "inline"}
				presets={COLOR_PRESETS}
				showAlpha
				showCopy
				showEyedropper
				disabled={disabled}
				name="brand-color"
				onChange={(next, detail) => {
					setColor(next);
					log("change", next, detail.oklch);
				}}
				onValueCommit={(next) => {
					log("commit", next);
				}}
				onEyedropperUnsupported={() => {
					log("eyedropper", "unsupported");
				}}
			/>
		</div>
	);
}

function OriginalCommandPalette() {
	const currentCase = getCaseParam();
	const isEmpty = currentCase === "empty";
	const isOpenDefault = currentCase === "open";
	const [open, setOpen] = useState(isOpenDefault);

	const groups: CommandMenuGroupDef[] = useMemo(() => {
		if (isEmpty) return [];
		return groupByKey(COMMAND_ITEMS, (i) => i.group).map((g) => ({
			heading: g.group ?? "命令",
			items: g.items.map((item) => ({
				id: item.id,
				label: item.label,
				description: item.description,
				shortcut: item.shortcut,
				keywords: item.keywords,
				href: item.href,
				disabled: item.disabled,
			})),
		}));
	}, [isEmpty]);

	const handleSearch = useCallback(async (query: string): Promise<CommandMenuGroupDef[]> => {
		if (isEmpty || !query.trim()) return [];
		const matched = ASYNC_COMMAND_RESULTS.filter((r) =>
			matchesFuzzyQuery(query, r.label, r.description, ...(r.keywords ?? []))
		);
		if (!matched.length) return [];
		return [
			{
				heading: "检索结果",
				items: matched.map((m) => ({
					id: m.id,
					label: m.label,
					description: m.description,
					keywords: m.keywords,
				})),
			},
		];
	}, [isEmpty]);

	return (
		<div style={{ width: "100%", maxWidth: 320, display: "flex", justifyContent: "center" }}>
			<CommandPalette
				open={open}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
				groups={groups}
				onSearch={handleSearch}
				searchDebounceMs={120}
				showRecentGroup
				showThemeGroup={false}
				showFooterHints
				placeholder="搜索命令或输入 val…"
				emptyMessage="未找到匹配命令"
				triggerProps={{ label: "打开命令面板", shortcut: "⌘K" }}
				onSelect={(item) => {
					log("select", item.id ?? item.label);
				}}
				onNavigate={(href, item) => {
					log("navigate", href, item.id ?? item.label);
				}}
			/>
		</div>
	);
}

export default function FieldsOriginalDemo() {
	switch (demo) {
		case "autocomplete":
			return <OriginalAutocomplete />;
		case "combobox":
			return <OriginalCombobox />;
		case "select":
			return <OriginalSelect />;
		case "input":
			return <OriginalInput />;
		case "input-otp":
			return <OriginalInputOtp />;
		case "color-picker":
			return <OriginalColorPicker />;
		case "command-palette":
			return <OriginalCommandPalette />;
		default:
			return <OriginalInput />;
	}
}
