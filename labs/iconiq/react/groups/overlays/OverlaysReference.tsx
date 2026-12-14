import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@valar/react-ui/alert-dialog";
import { Button } from "@valar/react-ui/button";
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuShortcut,
	ContextMenuTrigger,
} from "@valar/react-ui/context-menu";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@valar/react-ui/dialog";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@valar/react-ui/drawer";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@valar/react-ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@valar/react-ui/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/react-ui/popover";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@valar/react-ui/tooltip";
import { useState } from "react";
import { demo, disabled, log } from "../../../fixture";
import {
	actionOptions,
	caseName,
	contextItems,
	drawerSteps,
	selectOptions,
	tooltipSides,
} from "../../../groups/overlays/data";

export function OverlaysReference() {
	const [name, setName] = useState("Valar Overlays");
	const [selected, setSelected] = useState("in-progress");

	if (demo === "alert-dialog") {
		const isConfirm = caseName === "confirm";
		return (
			<div className="iq-ov-stage">
				<AlertDialog onOpenChange={(next) => log("open", next)}>
					<AlertDialogTrigger asChild>
						<Button variant={isConfirm ? "default" : "destructive"} disabled={disabled}>
							{isConfirm ? "发布版本" : "删除工作区"}
						</Button>
					</AlertDialogTrigger>
					<AlertDialogContent>
						<AlertDialogHeader>
							<AlertDialogTitle>
								{isConfirm ? "确认发布 v2.4.0？" : "确认删除当前工作区？"}
							</AlertDialogTitle>
							<AlertDialogDescription>
								Valar 现有 Alert Dialog 原语，提供标准确认弹窗行为。
							</AlertDialogDescription>
						</AlertDialogHeader>
						<AlertDialogFooter>
							<AlertDialogCancel onClick={() => log("cancel")}>取消</AlertDialogCancel>
							<AlertDialogAction onClick={() => log("confirm", isConfirm ? "publish" : "delete")}>
								{isConfirm ? "确认发布" : "永久删除"}
							</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
			</div>
		);
	}

	if (demo === "context-menu") {
		return (
			<div className="iq-ov-stage">
				<ContextMenu>
					<ContextMenuTrigger className="iq-ov-zone" aria-label="右键触发区">
						<strong>{contextItems.length ? "在此区域右键点击" : "空菜单目标区"}</strong>
						<span className="iq-ov-note">Valar 现有 Context Menu</span>
					</ContextMenuTrigger>
					{contextItems.length > 0 && (
						<ContextMenuContent>
							{contextItems.map((item, i) => (
								<div key={item.id}>
									<ContextMenuItem
										disabled={item.disabled}
										variant={item.destructive ? "destructive" : "default"}
										onSelect={() => log("select", item.id)}
									>
										{item.label}
										{item.shortcut && <ContextMenuShortcut>{item.shortcut}</ContextMenuShortcut>}
									</ContextMenuItem>
									{item.separatorAfter && i < contextItems.length - 1 && <ContextMenuSeparator />}
								</div>
							))}
						</ContextMenuContent>
					)}
				</ContextMenu>
			</div>
		);
	}

	if (demo === "dialog") {
		return (
			<div className="iq-ov-stage">
				<Dialog onOpenChange={(next) => log("open", next)}>
					<DialogTrigger asChild>
						<Button disabled={disabled}>编辑工作区</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>工作区设置</DialogTitle>
							<DialogDescription>Valar 现有 Dialog 原语。</DialogDescription>
						</DialogHeader>
						<label className="iq-ov-field">
							<span>工作区名称</span>
							<input
								className="iq-ov-input"
								value={name}
								onChange={(e) => setName(e.target.value)}
							/>
						</label>
						<DialogFooter>
							<DialogClose asChild>
								<Button variant="outline" onClick={() => log("cancel")}>
									取消
								</Button>
							</DialogClose>
							<DialogClose asChild>
								<Button onClick={() => log("save", name)}>保存更改</Button>
							</DialogClose>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>
		);
	}

	if (demo === "drawer") {
		const isRight = caseName === "right";
		return (
			<div className="iq-ov-stage">
				<Drawer direction={isRight ? "right" : "bottom"} onOpenChange={(next) => log("open", next)}>
					<DrawerTrigger asChild>
						<Button disabled={disabled}>{isRight ? "打开右侧抽屉" : "打开底部抽屉"}</Button>
					</DrawerTrigger>
					<DrawerContent>
						<DrawerHeader>
							<DrawerTitle>{isRight ? "筛选面板" : "发布检查清单"}</DrawerTitle>
							<DrawerDescription>Valar 现有 Drawer 原语。</DrawerDescription>
						</DrawerHeader>
						<div className="iq-ov-drawer-body">
							{drawerSteps.slice(0, 2).map((step) => (
								<div key={step.title} className="iq-ov-drawer-step">
									<strong>{step.title}</strong>
									<span>{step.desc}</span>
								</div>
							))}
						</div>
						<DrawerFooter>
							<DrawerClose asChild>
								<Button variant="outline" onClick={() => log("cancel")}>
									取消
								</Button>
							</DrawerClose>
							<DrawerClose asChild>
								<Button onClick={() => log("confirm", isRight ? "right" : "bottom")}>完成</Button>
							</DrawerClose>
						</DrawerFooter>
					</DrawerContent>
				</Drawer>
			</div>
		);
	}

	if (demo === "dropdown") {
		const isAction = caseName === "action";
		const opts = isAction ? actionOptions : selectOptions;
		const groups = Array.from(new Set(opts.map((o) => o.group)));
		return (
			<div className="iq-ov-stage">
				<DropdownMenu onOpenChange={(next) => log("open", next)}>
					<DropdownMenuTrigger asChild>
						<Button variant="outline" disabled={disabled}>
							{isAction ? "更多操作" : (opts.find((o) => o.value === selected)?.label ?? "选择状态")}
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						{groups.map((g, gi) => (
							<div key={g}>
								{gi > 0 && <DropdownMenuSeparator />}
								<DropdownMenuGroup>
									<DropdownMenuLabel>{g}</DropdownMenuLabel>
									{opts
										.filter((o) => o.group === g)
										.map((o) => (
											<DropdownMenuItem
												key={o.value}
												disabled={o.disabled}
												variant={o.destructive ? "destructive" : "default"}
												onSelect={() => {
													if (isAction) log("action", o.value);
													else {
														setSelected(o.value);
														log("change", o.value);
													}
												}}
											>
												{o.label}
											</DropdownMenuItem>
										))}
								</DropdownMenuGroup>
							</div>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		);
	}

	if (demo === "hover-card") {
		const isTop = caseName === "top";
		return (
			<div className="iq-ov-stage">
				<HoverCard>
					<HoverCardTrigger href="#valar" onClick={(e) => e.preventDefault()}>
						@valar-design
					</HoverCardTrigger>
					<HoverCardContent side={isTop ? "top" : "bottom"}>
						<strong style={{ display: "block", marginBottom: 4 }}>Valar Design</strong>
						<p className="iq-ov-desc">Valar 现有 Hover Card 原语。</p>
					</HoverCardContent>
				</HoverCard>
			</div>
		);
	}

	if (demo === "popover") {
		const isTop = caseName === "top";
		return (
			<div className="iq-ov-stage">
				<Popover onOpenChange={(next) => log("open", next)}>
					<PopoverTrigger asChild>
						<Button variant="outline" disabled={disabled}>
							{isTop ? "上方气泡" : "图层参数"}
						</Button>
					</PopoverTrigger>
					<PopoverContent side={isTop ? "top" : "bottom"}>
						<strong style={{ display: "block", marginBottom: 4 }}>尺寸与约束</strong>
						<p className="iq-ov-desc">Valar 现有 Popover 原语。</p>
					</PopoverContent>
				</Popover>
			</div>
		);
	}

	return (
		<div className="iq-ov-stage">
			<TooltipProvider>
				<div className="iq-ov-row">
					{tooltipSides.slice(0, caseName === "empty" ? 1 : 4).map((item) => (
						<Tooltip key={item.side}>
							<TooltipTrigger asChild>
								<Button variant="outline" onClick={() => log("click", item.side)}>
									{caseName === "empty" ? "无提示按钮" : item.label}
								</Button>
							</TooltipTrigger>
							{caseName !== "empty" && <TooltipContent side={item.side}>{item.tip}</TooltipContent>}
						</Tooltip>
					))}
				</div>
			</TooltipProvider>
		</div>
	);
}
