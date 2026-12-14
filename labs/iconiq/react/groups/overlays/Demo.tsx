import { Button } from "@valar/react-ui/button";
import { useState } from "react";
import { demo, disabled, log, reference } from "../../../fixture";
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
	AlertDialogPort,
	ContextMenuPort,
	DialogPort,
	DrawerPort,
	DropdownPort,
	HoverCardPort,
	PopoverPort,
	TooltipPort,
} from "./OverlaysPorted";
import { OverlaysReference } from "./OverlaysReference";

export default function OverlaysReactDemo() {
	const [guarded, setGuarded] = useState(false);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [workspaceName, setWorkspaceName] = useState("Valar Overlays");
	const [draft, setDraft] = useState(workspaceName);
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [dropdownVal, setDropdownVal] = useState("in-progress");
	const [popoverExpanded, setPopoverExpanded] = useState(false);

	if (reference) return <OverlaysReference />;

	if (demo === "alert-dialog") {
		const isConfirm = caseName === "confirm";
		return (
			<div className="iq-ov-stage">
				<AlertDialogPort
					triggerLabel={isConfirm ? "发布版本" : "删除工作区"}
					title={isConfirm ? "确认发布 v2.4.0？" : "确认删除当前工作区？"}
					description={
						isConfirm
							? "发布后所有成员将立即看到新版本。请先检查，再确认发布。"
							: "此操作不可撤销，关联的历史记录与配置将被永久清除。"
					}
					media={isConfirm ? "✓" : "!"}
					actionLabel={isConfirm ? (guarded ? "确认发布" : "检查并继续") : "永久删除"}
					actionVariant={isConfirm ? "default" : "destructive"}
					closeOnActionClick={!isConfirm || guarded}
					disabled={disabled}
					onOpenChange={(next) => {
						if (!next) setGuarded(false);
						log("open", next);
					}}
					onCancel={() => log("cancel")}
					onAction={() => {
						if (isConfirm && !guarded) {
							setGuarded(true);
							log("guard", "再次点击确认");
							return;
						}
						setGuarded(false);
						log("confirm", isConfirm ? "publish" : "delete");
					}}
				/>
				<p className="iq-ov-note">
					{isConfirm ? "非破坏确认（首次点击保持打开）" : "破坏性确认弹窗，点击遮罩不会关闭"}
				</p>
			</div>
		);
	}

	if (demo === "context-menu") {
		return (
			<div className="iq-ov-stage">
				<ContextMenuPort items={contextItems} onSelect={(id) => log("select", id)}>
					<strong>{contextItems.length ? "在此区域右键点击" : "空菜单目标区"}</strong>
					<span className="iq-ov-note">
						{contextItems.length ? "或聚焦后按 Shift+F10" : "items 为空时不会弹出菜单"}
					</span>
				</ContextMenuPort>
			</div>
		);
	}

	if (demo === "dialog") {
		return (
			<div className="iq-ov-stage">
				<DialogPort
					open={dialogOpen}
					onOpenChange={(next) => {
						if (next) setDraft(workspaceName);
						setDialogOpen(next);
						log("open", next);
					}}
					triggerLabel="编辑工作区"
					title="工作区设置"
					description="修改名称后保存，按 Esc 或点击遮罩可关闭。"
					disabled={disabled}
				>
					<label className="iq-ov-field">
						<span>工作区名称</span>
						<input
							className="iq-ov-input"
							value={draft}
							onChange={(e) => setDraft(e.target.value)}
						/>
					</label>
					<div className="iq-ov-footer">
						<Button
							variant="outline"
							onClick={() => {
								log("cancel");
								setDialogOpen(false);
							}}
						>
							取消
						</Button>
						<Button
							onClick={() => {
								setWorkspaceName(draft);
								log("save", draft);
								setDialogOpen(false);
							}}
						>
							保存更改
						</Button>
					</div>
				</DialogPort>
				<p className="iq-ov-note">当前名称：{workspaceName}</p>
			</div>
		);
	}

	if (demo === "drawer") {
		const isRight = caseName === "right";
		return (
			<div className="iq-ov-stage">
				<DrawerPort
					open={drawerOpen}
					onOpenChange={(next) => {
						setDrawerOpen(next);
						log("open", next);
					}}
					direction={isRight ? "right" : "bottom"}
					showCloseButton={isRight}
					triggerLabel={isRight ? "打开右侧抽屉" : "打开底部抽屉"}
					title={isRight ? "筛选面板" : "发布检查清单"}
					description="支持方向切换、内部滚动与拖拽关闭。"
					disabled={disabled}
					footer={
						<>
							<Button
								variant="outline"
								onClick={() => {
									log("cancel");
									setDrawerOpen(false);
								}}
							>
								取消
							</Button>
							<Button
								onClick={() => {
									log("confirm", isRight ? "right" : "bottom");
									setDrawerOpen(false);
								}}
							>
								完成
							</Button>
						</>
					}
				>
					{drawerSteps.map((step) => (
						<div key={step.title} className="iq-ov-drawer-step">
							<strong>{step.title}</strong>
							<span>{step.desc}</span>
						</div>
					))}
				</DrawerPort>
			</div>
		);
	}

	if (demo === "dropdown") {
		const isAction = caseName === "action";
		return (
			<div className="iq-ov-stage">
				<DropdownPort
					variant={isAction ? "action" : "select"}
					options={isAction ? actionOptions : selectOptions}
					value={isAction ? undefined : dropdownVal}
					placeholder={isAction ? "更多操作" : "选择状态"}
					disabled={disabled}
					onOpenChange={(next) => log("open", next)}
					onValueChange={(val) => {
						setDropdownVal(val);
						log("change", val);
					}}
					onAction={(val) => log("action", val)}
				/>
				<p className="iq-ov-note">
					{isAction ? "动作模式：点击项直接触发事件" : `当前选中：${dropdownVal}`}
				</p>
			</div>
		);
	}

	if (demo === "hover-card") {
		const isTop = caseName === "top";
		return (
			<div className="iq-ov-stage">
				<HoverCardPort
					triggerLabel="@valar-design"
					side={isTop ? "top" : "bottom"}
					openDelay={isTop ? 120 : 80}
					closeDelay={isTop ? 180 : 120}
					onOpenChange={(next) => log("open", next)}
				>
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
					<Button variant="outline" size="sm" onClick={() => log("follow", "valar-design")}>
						关注更新
					</Button>
				</HoverCardPort>
				<p className="iq-ov-note">
					{isTop ? "上方展开（120ms / 180ms）" : "下方展开（80ms / 120ms）"}
				</p>
			</div>
		);
	}

	if (demo === "popover") {
		const isTop = caseName === "top";
		return (
			<div className="iq-ov-stage">
				<PopoverPort
					triggerLabel={isTop ? "上方气泡" : "图层参数"}
					side={isTop ? "top" : "bottom"}
					disabled={disabled}
					onOpenChange={(next) => log("open", next)}
				>
					<div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
						<strong style={{ fontSize: 13 }}>尺寸与约束</strong>
						<p className="iq-ov-desc">展开高级选项可观察气泡高度随内容变化。</p>
						<Button
							variant="outline"
							size="sm"
							onClick={() => {
								setPopoverExpanded((v) => !v);
								log("toggle", !popoverExpanded);
							}}
						>
							{popoverExpanded ? "收起更多选项" : "更多选项"}
						</Button>
						<div className="iq-ov-popover-extra" data-expanded={popoverExpanded}>
							<div>
								<div className="iq-ov-drawer-step" style={{ marginTop: 4 }}>
									<strong>碰撞留白：12 px</strong>
									<span>支持方向感知入场与 Esc 归焦。</span>
								</div>
							</div>
						</div>
					</div>
				</PopoverPort>
			</div>
		);
	}

	if (caseName === "empty") {
		return (
			<div className="iq-ov-stage">
				<TooltipPort content="   " label="无提示按钮" onClick={() => log("click", "empty")} />
				<p className="iq-ov-note">空内容或纯空白直接返回子元素，不挂载提示层</p>
			</div>
		);
	}

	if (caseName === "delay") {
		return (
			<div className="iq-ov-stage">
				<div className="iq-ov-row">
					<TooltipPort
						content="立即显示（0s）"
						delay={0}
						side="top"
						label="0 ms 延迟"
						onClick={() => log("click", "instant")}
					/>
					<TooltipPort
						content="延迟 400ms 显示"
						delay={0.4}
						side="bottom"
						label="400 ms 延迟"
						onClick={() => log("click", "slow")}
					/>
				</div>
			</div>
		);
	}

	return (
		<div className="iq-ov-stage">
			<div className="iq-ov-row">
				{tooltipSides.map((item) => (
					<TooltipPort
						key={item.side}
						content={item.tip}
						side={item.side}
						label={item.label}
						onClick={() => log("click", item.side)}
					/>
				))}
			</div>
		</div>
	);
}
