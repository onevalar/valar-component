<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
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
	import AlertDialogPort from "./AlertDialogPort.svelte";
	import ContextMenuPort from "./ContextMenuPort.svelte";
	import DialogPort from "./DialogPort.svelte";
	import DrawerPort from "./DrawerPort.svelte";
	import DropdownPort from "./DropdownPort.svelte";
	import HoverCardPort from "./HoverCardPort.svelte";
	import OverlaysReference from "./OverlaysReference.svelte";
	import PopoverPort from "./PopoverPort.svelte";
	import TooltipPort from "./TooltipPort.svelte";

	let guarded = $state(false);
	let dialogOpen = $state(false);
	let workspaceName = $state("Valar Overlays");
	let draft = $state("");
	let drawerOpen = $state(false);
	let dropdownVal = $state("in-progress");
	let popoverExpanded = $state(false);

	const isConfirm = caseName === "confirm";
	const isRight = caseName === "right";
	const isAction = caseName === "action";
	const isTop = caseName === "top";
</script>

{#if reference}
	<OverlaysReference />
{:else if demo === "alert-dialog"}
	<div class="iq-ov-stage">
		<AlertDialogPort
			triggerLabel={isConfirm ? "发布版本" : "删除工作区"}
			title={isConfirm ? "确认发布 v2.4.0？" : "确认删除当前工作区？"}
			description={isConfirm
				? "发布后所有成员将立即看到新版本。请先检查，再确认发布。"
				: "此操作不可撤销，关联的历史记录与配置将被永久清除。"}
			media={isConfirm ? "✓" : "!"}
			actionLabel={isConfirm ? (guarded ? "确认发布" : "检查并继续") : "永久删除"}
			actionVariant={isConfirm ? "default" : "destructive"}
			closeOnActionClick={!isConfirm || guarded}
			{disabled}
			onOpenChange={(next) => {
				if (!next) guarded = false;
				log("open", next);
			}}
			onCancel={() => log("cancel")}
			onAction={() => {
				if (isConfirm && !guarded) {
					guarded = true;
					log("guard", "再次点击确认");
					return;
				}
				guarded = false;
				log("confirm", isConfirm ? "publish" : "delete");
			}}
		/>
		<p class="iq-ov-note">
			{isConfirm ? "非破坏确认（首次点击保持打开）" : "破坏性确认弹窗，点击遮罩不会关闭"}
		</p>
	</div>
{:else if demo === "context-menu"}
	<div class="iq-ov-stage">
		<ContextMenuPort items={contextItems} onSelect={(id) => log("select", id)}>
			<strong>{contextItems.length ? "在此区域右键点击" : "空菜单目标区"}</strong>
			<span class="iq-ov-note">
				{contextItems.length ? "或聚焦后按 Shift+F10" : "items 为空时不会弹出菜单"}
			</span>
		</ContextMenuPort>
	</div>
{:else if demo === "dialog"}
	<div class="iq-ov-stage">
		<DialogPort
			bind:open={dialogOpen}
			onOpenChange={(next) => {
				if (next) draft = workspaceName;
				log("open", next);
			}}
			triggerLabel="编辑工作区"
			title="工作区设置"
			description="修改名称后保存，按 Esc 或点击遮罩可关闭。"
			{disabled}
		>
			<label class="iq-ov-field">
				<span>工作区名称</span>
				<input class="iq-ov-input" bind:value={draft} />
			</label>
			<div class="iq-ov-footer">
				<Button
					variant="outline"
					onclick={() => {
						log("cancel");
						dialogOpen = false;
					}}
				>
					取消
				</Button>
				<Button
					onclick={() => {
						workspaceName = draft;
						log("save", draft);
						dialogOpen = false;
					}}
				>
					保存更改
				</Button>
			</div>
		</DialogPort>
		<p class="iq-ov-note">当前名称：{workspaceName}</p>
	</div>
{:else if demo === "drawer"}
	<div class="iq-ov-stage">
		<DrawerPort
			bind:open={drawerOpen}
			onOpenChange={(next) => log("open", next)}
			direction={isRight ? "right" : "bottom"}
			showCloseButton={isRight}
			triggerLabel={isRight ? "打开右侧抽屉" : "打开底部抽屉"}
			title={isRight ? "筛选面板" : "发布检查清单"}
			description="支持方向切换、内部滚动与拖拽关闭。"
			{disabled}
		>
			{#each drawerSteps as step (step.title)}
				<div class="iq-ov-drawer-step">
					<strong>{step.title}</strong>
					<span>{step.desc}</span>
				</div>
			{/each}
			{#snippet footer()}
				<Button
					variant="outline"
					onclick={() => {
						log("cancel");
						drawerOpen = false;
					}}
				>
					取消
				</Button>
				<Button
					onclick={() => {
						log("confirm", isRight ? "right" : "bottom");
						drawerOpen = false;
					}}
				>
					完成
				</Button>
			{/snippet}
		</DrawerPort>
	</div>
{:else if demo === "dropdown"}
	<div class="iq-ov-stage">
		<DropdownPort
			variant={isAction ? "action" : "select"}
			options={isAction ? actionOptions : selectOptions}
			value={isAction ? undefined : dropdownVal}
			placeholder={isAction ? "更多操作" : "选择状态"}
			{disabled}
			onOpenChange={(next) => log("open", next)}
			onValueChange={(val) => {
				dropdownVal = val;
				log("change", val);
			}}
			onAction={(val) => log("action", val)}
		/>
		<p class="iq-ov-note">
			{isAction ? "动作模式：点击项直接触发事件" : `当前选中：${dropdownVal}`}
		</p>
	</div>
{:else if demo === "hover-card"}
	<div class="iq-ov-stage">
		<HoverCardPort
			triggerLabel="@valar-design"
			side={isTop ? "top" : "bottom"}
			openDelay={isTop ? 120 : 80}
			closeDelay={isTop ? 180 : 120}
			onOpenChange={(next) => log("open", next)}
		>
			<div class="iq-ov-card-meta">
				<span class="iq-ov-avatar">V</span>
				<div>
					<strong style="display:block;font-size:13px">Valar Design</strong>
					<span class="iq-ov-note">三框架一致交互规范</span>
				</div>
			</div>
			<p class="iq-ov-desc" style="margin-bottom:8px">
				鼠标跨过触发器与浮卡间隙时保持开启，聚焦内部按钮亦不会收起。
			</p>
			<Button variant="outline" size="sm" onclick={() => log("follow", "valar-design")}>
				关注更新
			</Button>
		</HoverCardPort>
		<p class="iq-ov-note">
			{isTop ? "上方展开（120ms / 180ms）" : "下方展开（80ms / 120ms）"}
		</p>
	</div>
{:else if demo === "popover"}
	<div class="iq-ov-stage">
		<PopoverPort
			triggerLabel={isTop ? "上方气泡" : "图层参数"}
			side={isTop ? "top" : "bottom"}
			{disabled}
			onOpenChange={(next) => log("open", next)}
		>
			<div style="display:flex;flex-direction:column;gap:8px">
				<strong style="font-size:13px">尺寸与约束</strong>
				<p class="iq-ov-desc">展开高级选项可观察气泡高度随内容变化。</p>
				<Button
					variant="outline"
					size="sm"
					onclick={() => {
						popoverExpanded = !popoverExpanded;
						log("toggle", popoverExpanded);
					}}
				>
					{popoverExpanded ? "收起更多选项" : "更多选项"}
				</Button>
				<div class="iq-ov-popover-extra" data-expanded={popoverExpanded}>
					<div>
						<div class="iq-ov-drawer-step" style="margin-top:4px">
							<strong>碰撞留白：12 px</strong>
							<span>支持方向感知入场与 Esc 归焦。</span>
						</div>
					</div>
				</div>
			</div>
		</PopoverPort>
	</div>
{:else if caseName === "empty"}
	<div class="iq-ov-stage">
		<TooltipPort content="   " label="无提示按钮" onClick={() => log("click", "empty")} />
		<p class="iq-ov-note">空内容或纯空白直接返回子元素，不挂载提示层</p>
	</div>
{:else if caseName === "delay"}
	<div class="iq-ov-stage">
		<div class="iq-ov-row">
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
{:else}
	<div class="iq-ov-stage">
		<div class="iq-ov-row">
			{#each tooltipSides as item (item.side)}
				<TooltipPort
					content={item.tip}
					side={item.side}
					label={item.label}
					onClick={() => log("click", item.side)}
				/>
			{/each}
		</div>
	</div>
{/if}
