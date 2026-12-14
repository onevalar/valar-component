import { useState } from "react";
import { demo, disabled, log } from "../fixture";

const choices = [
	{ value: "team", label: "团队" },
	{ value: "personal", label: "个人" },
];
const changed = (value) => log("change", value);

// Extra upstream implementations of the same feature, loaded only in the source frame.
export function Alternate({ ui: U }) {
	const [progress, setProgress] = useState(40);
	switch (demo) {
		case "accordion":
			return (
				<U.Accordion
					items={choices.map(({ value, label }) => ({
						id: value,
						title: label,
						content: `${label}设置`,
					}))}
					onValueChange={changed}
				/>
			);
		case "avatar":
			return <U.Avatar name="Alex Morgan" fallback="AM" />;
		case "button":
			return (
				<U.Button disabled={disabled} onClick={() => log("保存")}>
					保存更改
				</U.Button>
			);
		case "checkbox":
			return <U.Checkbox disabled={disabled} label="接收通知" onCheckedChange={changed} />;
		case "checkbox-group":
			return <U.CheckboxGroup disabled={disabled} options={choices} onChange={changed} />;
		case "radiogroup":
			return (
				<U.RadioGroup label="工作区" options={choices} disabled={disabled} onChange={changed} />
			);
		case "switch":
			return <U.Switch label="接收通知" disabled={disabled} onCheckedChange={changed} />;
		case "toggle":
			return (
				<U.Toggle disabled={disabled} onPressedChange={changed}>
					加粗
				</U.Toggle>
			);
		case "togglegroup":
			return (
				<U.ToggleGroup disabled={disabled} onValueChange={changed}>
					{choices.map((c) => (
						<U.ToggleGroupItem key={c.value} value={c.value}>
							{c.label}
						</U.ToggleGroupItem>
					))}
				</U.ToggleGroup>
			);
		case "slider":
			return (
				<U.Slider disabled={disabled} label="音量" defaultValue={40} showValue onChange={changed} />
			);
		case "progress":
			return (
				<>
					<U.Progress label="导入进度" value={progress} showValue />
					<button
						onClick={() => {
							const n = (progress + 20) % 120;
							setProgress(n);
							changed(n);
						}}
					>
						更新进度
					</button>
				</>
			);
		case "separator":
			return (
				<>
					<span>工作区</span>
					<U.Separator />
					<span>个人设置</span>
				</>
			);
		case "tabs":
			return (
				<U.Tabs defaultValue="team" onValueChange={changed}>
					<U.TabsList>
						{choices.map((c) => (
							<U.TabsTrigger key={c.value} value={c.value}>
								{c.label}
							</U.TabsTrigger>
						))}
					</U.TabsList>
					{choices.map((c) => (
						<U.TabsContent key={c.value} value={c.value}>
							{c.label}设置
						</U.TabsContent>
					))}
				</U.Tabs>
			);
		case "select":
			return (
				<U.Select disabled={disabled} defaultValue="team" onValueChange={changed}>
					<U.SelectTrigger aria-label="工作区">
						<U.SelectValue />
					</U.SelectTrigger>
					<U.SelectContent>
						{choices.map((c) => (
							<U.SelectItem key={c.value} value={c.value}>
								{c.label}
							</U.SelectItem>
						))}
					</U.SelectContent>
				</U.Select>
			);
		case "combobox":
			return (
				<U.Combobox items={choices.map((c) => c.label)} disabled={disabled} onValueChange={changed}>
					<U.ComboboxInput placeholder="搜索工作区" />
					<U.ComboboxContent>
						<U.ComboboxList>
							{(item) => (
								<U.ComboboxItem key={item} value={item}>
									{item}
								</U.ComboboxItem>
							)}
						</U.ComboboxList>
					</U.ComboboxContent>
				</U.Combobox>
			);
		case "collapsible":
			return (
				<U.Collapsible onOpenChange={changed}>
					<U.CollapsibleTrigger>更多设置</U.CollapsibleTrigger>
					<U.CollapsibleContent>通知与隐私</U.CollapsibleContent>
				</U.Collapsible>
			);
		case "popover":
			return (
				<U.Popover onOpenChange={changed}>
					<U.PopoverTrigger>查看详情</U.PopoverTrigger>
					<U.PopoverContent>团队空间</U.PopoverContent>
				</U.Popover>
			);
		case "hover-card":
			return (
				<U.HoverCard onOpenChange={changed}>
					<U.HoverCardTrigger>Alex Morgan</U.HoverCardTrigger>
					<U.HoverCardContent>产品设计师</U.HoverCardContent>
				</U.HoverCard>
			);
		case "tooltip":
			return (
				<U.Tooltip content="复制链接">
					<button>悬停查看提示</button>
				</U.Tooltip>
			);
		case "dropdown":
			return (
				<U.Dropdown onValueChange={changed}>
					<U.DropdownTrigger>切换工作区</U.DropdownTrigger>
					<U.DropdownContent>
						{choices.map((c) => (
							<U.DropdownItem key={c.value} value={c.value}>
								{c.label}
							</U.DropdownItem>
						))}
					</U.DropdownContent>
				</U.Dropdown>
			);
		case "context-menu":
			return (
				<U.ContextMenu>
					<U.ContextMenuTrigger>在这里右击</U.ContextMenuTrigger>
					<U.ContextMenuContent>
						<U.ContextMenuItem onClick={() => log("复制")}>复制</U.ContextMenuItem>
					</U.ContextMenuContent>
				</U.ContextMenu>
			);
		case "dialog":
			return (
				<U.Dialog onOpenChange={changed}>
					<U.DialogTrigger>工作区设置</U.DialogTrigger>
					<U.DialogContent>
						<U.DialogTitle>团队</U.DialogTitle>
						<U.DialogDescription>更新团队信息</U.DialogDescription>
						<U.DialogClose>关闭</U.DialogClose>
					</U.DialogContent>
				</U.Dialog>
			);
		case "alert-dialog":
			return (
				<U.AlertDialog onOpenChange={changed}>
					<U.AlertDialogTrigger>归档</U.AlertDialogTrigger>
					<U.AlertDialogContent>
						<U.AlertDialogTitle>归档项目？</U.AlertDialogTitle>
						<U.AlertDialogDescription>可稍后恢复。</U.AlertDialogDescription>
						<U.AlertDialogCancel>取消</U.AlertDialogCancel>
						<U.AlertDialogAction onClick={() => log("归档")}>确认</U.AlertDialogAction>
					</U.AlertDialogContent>
				</U.AlertDialog>
			);
		default:
			throw new Error(`No alternate source for ${demo}`);
	}
}
