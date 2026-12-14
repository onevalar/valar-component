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
import "../../../groups/overlays/overlays.css";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "../../registry/b-alert-dialog";
import { ContextMenu } from "../../registry/context-menu";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "../../registry/dialog";
import {
	Drawer,
	DrawerAction,
	DrawerBody,
	DrawerCancel,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerMedia,
	DrawerTitle,
	DrawerTrigger,
} from "../../registry/drawer";
import {
	Dropdown,
	DropdownContent,
	DropdownGroup,
	DropdownItem,
	DropdownSeparator,
	DropdownTrigger,
	DropdownValue,
} from "../../registry/dropdown";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../../registry/hover-card";
import { Popover, PopoverContent, PopoverTrigger } from "../../registry/popover";
import { Tooltip } from "../../registry/tooltip";

function AlertDialogOriginal() {
	const [open, setOpen] = useState(false);
	const [guarded, setGuarded] = useState(false);
	const isConfirm = caseName === "confirm";
	return (
		<div className="iq-ov-stage">
			<AlertDialog
				open={open}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
			>
				<AlertDialogTrigger disabled={disabled}>
					{isConfirm ? "发布版本" : "删除工作区"}
				</AlertDialogTrigger>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogMedia>{isConfirm ? "✓" : "!"}</AlertDialogMedia>
						<AlertDialogTitle>
							{isConfirm ? "确认发布 v2.4.0？" : "确认删除当前工作区？"}
						</AlertDialogTitle>
						<AlertDialogDescription>
							{isConfirm
								? "发布后所有成员将立即看到新版本，首次点击演示 closeOnClick 阻断关闭。"
								: "此操作不可撤销，关联的历史记录与配置将被永久清除。"}
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel onClick={() => log("cancel")}>取消</AlertDialogCancel>
						<AlertDialogAction
							variant={isConfirm ? "default" : "destructive"}
							closeOnClick={!isConfirm || guarded}
							onClick={() => {
								if (isConfirm && !guarded) {
									setGuarded(true);
									log("guard", "再次点击确认");
									return;
								}
								setGuarded(false);
								log("confirm", isConfirm ? "publish" : "delete");
							}}
						>
							{isConfirm ? (guarded ? "确认发布" : "检查并继续") : "永久删除"}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
			<p className="iq-ov-note">
				{isConfirm ? "非破坏确认（首次点击保持打开）" : "破坏性确认弹窗，点击遮罩不会关闭"}
			</p>
		</div>
	);
}

function ContextMenuOriginal() {
	const items = contextItems.map((item) => ({
		label: item.label,
		shortcut: item.shortcut,
		disabled: item.disabled,
		destructive: item.destructive,
		separatorAfter: item.separatorAfter,
		onSelect: () => log("select", item.id),
	}));
	return (
		<div className="iq-ov-stage">
			<ContextMenu items={items}>
				<div className="iq-ov-zone" aria-label="右键触发区">
					<strong>{items.length ? "在此区域右键点击" : "空菜单目标区"}</strong>
					<span className="iq-ov-note">
						{items.length ? "或聚焦后按 Shift+F10" : "items 为空时不会弹出菜单"}
					</span>
				</div>
			</ContextMenu>
		</div>
	);
}

function DialogOriginal() {
	const [open, setOpen] = useState(false);
	const [name, setName] = useState("Valar Overlays");
	return (
		<div className="iq-ov-stage">
			<Dialog
				open={open}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
			>
				<DialogTrigger asChild>
					<button type="button" className="iq-ov-btn" data-variant="primary" disabled={disabled}>
						编辑工作区
					</button>
				</DialogTrigger>
				<DialogContent open={open}>
					<DialogHeader>
						<DialogTitle>工作区设置</DialogTitle>
						<DialogDescription>修改名称后保存，按 Esc 或点击遮罩可关闭。</DialogDescription>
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
							<button type="button" className="iq-ov-btn" onClick={() => log("cancel")}>
								取消
							</button>
						</DialogClose>
						<button
							type="button"
							className="iq-ov-btn"
							data-variant="primary"
							onClick={() => {
								log("save", name);
								setOpen(false);
							}}
						>
							保存更改
						</button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
			<p className="iq-ov-note">当前名称：{name}</p>
		</div>
	);
}

function DrawerOriginal() {
	const [open, setOpen] = useState(false);
	const isRight = caseName === "right";
	return (
		<div className="iq-ov-stage">
			<Drawer
				open={open}
				direction={isRight ? "right" : "bottom"}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
			>
				<DrawerTrigger disabled={disabled}>
					{isRight ? "打开右侧抽屉" : "打开底部抽屉"}
				</DrawerTrigger>
				<DrawerContent size={isRight ? "sm" : "default"} showCloseButton={isRight}>
					<DrawerHeader>
						<DrawerMedia>D</DrawerMedia>
						<DrawerTitle>{isRight ? "筛选面板" : "发布检查清单"}</DrawerTitle>
						<DrawerDescription>支持方向切换、内部滚动与拖拽关闭。</DrawerDescription>
					</DrawerHeader>
					<DrawerBody>
						{drawerSteps.map((step) => (
							<div key={step.title} className="iq-ov-drawer-step" style={{ marginBottom: 8 }}>
								<strong>{step.title}</strong>
								<span>{step.desc}</span>
							</div>
						))}
					</DrawerBody>
					<DrawerFooter>
						<DrawerCancel onClick={() => log("cancel")}>取消</DrawerCancel>
						<DrawerAction onClick={() => log("confirm", isRight ? "right" : "bottom")}>
							完成
						</DrawerAction>
					</DrawerFooter>
				</DrawerContent>
			</Drawer>
		</div>
	);
}

function DropdownOriginal() {
	const isAction = caseName === "action";
	const [value, setValue] = useState<string | undefined>("in-progress");
	const options = isAction ? actionOptions : selectOptions;
	const groups = Array.from(new Set(options.map((o) => o.group)));
	return (
		<div className="iq-ov-stage">
			<Dropdown
				variant={isAction ? "action" : "select"}
				value={isAction ? undefined : value}
				onOpenChange={(next) => log("open", next)}
				onValueChange={(next) => {
					setValue(next);
					log("change", next);
				}}
			>
				<DropdownTrigger disabled={disabled}>
					{isAction ? "更多操作" : <DropdownValue placeholder="选择状态" />}
				</DropdownTrigger>
				<DropdownContent>
					{groups.map((g, gi) => (
						<div key={g}>
							{gi > 0 && <DropdownSeparator />}
							<DropdownGroup label={g}>
								{options
									.filter((o) => o.group === g)
									.map((o) => (
										<DropdownItem
											key={o.value}
											value={o.value}
											disabled={o.disabled}
											style={o.destructive ? { color: "var(--destructive)" } : undefined}
											onClick={() => {
												if (isAction) log("action", o.value);
											}}
										>
											{o.label}
										</DropdownItem>
									))}
							</DropdownGroup>
						</div>
					))}
				</DropdownContent>
			</Dropdown>
			<p className="iq-ov-note">
				{isAction ? "动作模式：点击项直接触发事件" : `当前选中：${value ?? "无"}`}
			</p>
		</div>
	);
}

function HoverCardOriginal() {
	const isTop = caseName === "top";
	return (
		<div className="iq-ov-stage">
			<HoverCard openDelay={isTop ? 120 : 80} closeDelay={isTop ? 180 : 120}>
				<HoverCardTrigger onFocus={() => log("focus", "trigger")}>@valar-design</HoverCardTrigger>
				<HoverCardContent side={isTop ? "top" : "bottom"} sideOffset={10}>
					<div className="iq-ov-card-meta">
						<span className="iq-ov-avatar">V</span>
						<div>
							<strong style={{ display: "block", fontSize: 13 }}>Valar Design</strong>
							<span className="iq-ov-note">三框架一致交互规范</span>
						</div>
					</div>
					<p className="iq-ov-desc" style={{ marginBottom: 8 }}>
						鼠标跨过触发器与浮卡间隙时保持开启，聚焦内部按钮亦不会收起。
					</p>
					<button
						type="button"
						className="iq-ov-btn"
						onClick={() => log("follow", "valar-design")}
					>
						关注更新
					</button>
				</HoverCardContent>
			</HoverCard>
			<p className="iq-ov-note">{isTop ? "上方展开（120ms / 180ms）" : "下方展开（80ms / 120ms）"}</p>
		</div>
	);
}

function PopoverOriginal() {
	const [open, setOpen] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const isTop = caseName === "top";
	return (
		<div className="iq-ov-stage">
			<Popover
				open={open}
				onOpenChange={(next) => {
					setOpen(next);
					log("open", next);
				}}
			>
				<PopoverTrigger asChild>
					<button type="button" className="iq-ov-btn" disabled={disabled}>
						{isTop ? "上方气泡" : "图层参数"}
					</button>
				</PopoverTrigger>
				<PopoverContent side={isTop ? "top" : "bottom"} sideOffset={8}>
					<div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
						<strong style={{ fontSize: 13 }}>尺寸与约束</strong>
						<p className="iq-ov-desc">展开高级选项可观察气泡高度随内容变化。</p>
						<button
							type="button"
							className="iq-ov-btn"
							onClick={() => {
								setExpanded((v) => !v);
								log("toggle", !expanded);
							}}
						>
							{expanded ? "收起更多选项" : "更多选项"}
						</button>
						{expanded && (
							<div className="iq-ov-drawer-step">
								<strong>碰撞留白：12 px</strong>
								<span>支持方向感知入场与 Esc 归焦。</span>
							</div>
						)}
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}

function TooltipOriginal() {
	if (caseName === "empty") {
		return (
			<div className="iq-ov-stage">
				<Tooltip content="   ">
					<button type="button" className="iq-ov-btn" onClick={() => log("click", "empty")}>
						无提示按钮
					</button>
				</Tooltip>
				<p className="iq-ov-note">空内容或纯空白直接返回子元素，不挂载提示层</p>
			</div>
		);
	}
	if (caseName === "delay") {
		return (
			<div className="iq-ov-stage">
				<div className="iq-ov-row">
					<Tooltip content="立即显示（0s）" delay={0} side="top">
						<button type="button" className="iq-ov-btn" onClick={() => log("click", "instant")}>
							0 ms 延迟
						</button>
					</Tooltip>
					<Tooltip content="延迟 400ms 显示" delay={0.4} side="bottom">
						<button type="button" className="iq-ov-btn" onClick={() => log("click", "slow")}>
							400 ms 延迟
						</button>
					</Tooltip>
				</div>
			</div>
		);
	}
	return (
		<div className="iq-ov-stage">
			<div className="iq-ov-row">
				{tooltipSides.map((item) => (
					<Tooltip key={item.side} content={item.tip} side={item.side}>
						<button type="button" className="iq-ov-btn" onClick={() => log("click", item.side)}>
							{item.label}
						</button>
					</Tooltip>
				))}
			</div>
		</div>
	);
}

export default function OverlaysOriginalDemo() {
	switch (demo) {
		case "alert-dialog":
			return <AlertDialogOriginal />;
		case "context-menu":
			return <ContextMenuOriginal />;
		case "dialog":
			return <DialogOriginal />;
		case "drawer":
			return <DrawerOriginal />;
		case "dropdown":
			return <DropdownOriginal />;
		case "hover-card":
			return <HoverCardOriginal />;
		case "popover":
			return <PopoverOriginal />;
		case "tooltip":
			return <TooltipOriginal />;
		default:
			return <p className="iq-ov-note">未知演示：{demo}</p>;
	}
}
