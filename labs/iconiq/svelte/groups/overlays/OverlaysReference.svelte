<script lang="ts">
	import * as AlertDialog from "@valar/svelte-ui/alert-dialog";
	import { Button, buttonVariants } from "@valar/svelte-ui/button";
	import * as ContextMenu from "@valar/svelte-ui/context-menu";
	import * as Dialog from "@valar/svelte-ui/dialog";
	import * as Drawer from "@valar/svelte-ui/drawer";
	import * as DropdownMenu from "@valar/svelte-ui/dropdown-menu";
	import * as HoverCard from "@valar/svelte-ui/hover-card";
	import * as Popover from "@valar/svelte-ui/popover";
	import * as Tooltip from "@valar/svelte-ui/tooltip";
	import { demo, disabled, log } from "../../../fixture";
	import {
		actionOptions,
		caseName,
		contextItems,
		drawerSteps,
		selectOptions,
		tooltipSides,
	} from "../../../groups/overlays/data";

	let name = $state("Valar Overlays");
	let selected = $state("in-progress");
	const isConfirm = caseName === "confirm";
	const isRight = caseName === "right";
	const isAction = caseName === "action";
	const isTop = caseName === "top";
	const dropdownOpts = isAction ? actionOptions : selectOptions;
	const dropdownGroups = Array.from(new Set(dropdownOpts.map((o) => o.group)));
	const selectedLabel = $derived(
		dropdownOpts.find((o) => o.value === selected)?.label ?? "选择状态",
	);
</script>

{#if demo === "alert-dialog"}
	<div class="iq-ov-stage">
		<AlertDialog.Root onOpenChange={(next) => log("open", next)}>
			<AlertDialog.Trigger
				class={buttonVariants({ variant: isConfirm ? "default" : "destructive" })}
				{disabled}
			>
				{isConfirm ? "发布版本" : "删除工作区"}
			</AlertDialog.Trigger>
			<AlertDialog.Content>
				<AlertDialog.Header>
					<AlertDialog.Title>
						{isConfirm ? "确认发布 v2.4.0？" : "确认删除当前工作区？"}
					</AlertDialog.Title>
					<AlertDialog.Description>
						Valar 现有 Alert Dialog 原语，提供标准确认弹窗行为。
					</AlertDialog.Description>
				</AlertDialog.Header>
				<AlertDialog.Footer>
					<AlertDialog.Cancel onclick={() => log("cancel")}>取消</AlertDialog.Cancel>
					<AlertDialog.Action onclick={() => log("confirm", isConfirm ? "publish" : "delete")}>
						{isConfirm ? "确认发布" : "永久删除"}
					</AlertDialog.Action>
				</AlertDialog.Footer>
			</AlertDialog.Content>
		</AlertDialog.Root>
	</div>
{:else if demo === "context-menu"}
	<div class="iq-ov-stage">
		<ContextMenu.Root>
			<ContextMenu.Trigger class="iq-ov-zone" aria-label="右键触发区">
				<strong>{contextItems.length ? "在此区域右键点击" : "空菜单目标区"}</strong>
				<span class="iq-ov-note">Valar 现有 Context Menu</span>
			</ContextMenu.Trigger>
			{#if contextItems.length}
				<ContextMenu.Content>
					{#each contextItems as item, i (item.id)}
						<ContextMenu.Item
							disabled={item.disabled}
							variant={item.destructive ? "destructive" : "default"}
							onSelect={() => log("select", item.id)}
						>
							{item.label}
							{#if item.shortcut}
								<ContextMenu.Shortcut>{item.shortcut}</ContextMenu.Shortcut>
							{/if}
						</ContextMenu.Item>
						{#if item.separatorAfter && i < contextItems.length - 1}
							<ContextMenu.Separator />
						{/if}
					{/each}
				</ContextMenu.Content>
			{/if}
		</ContextMenu.Root>
	</div>
{:else if demo === "dialog"}
	<div class="iq-ov-stage">
		<Dialog.Root onOpenChange={(next) => log("open", next)}>
			<Dialog.Trigger class={buttonVariants()} {disabled}>编辑工作区</Dialog.Trigger>
			<Dialog.Content>
				<Dialog.Header>
					<Dialog.Title>工作区设置</Dialog.Title>
					<Dialog.Description>Valar 现有 Dialog 原语。</Dialog.Description>
				</Dialog.Header>
				<label class="iq-ov-field">
					<span>工作区名称</span>
					<input class="iq-ov-input" bind:value={name} />
				</label>
				<Dialog.Footer>
					<Dialog.Close class={buttonVariants({ variant: "outline" })} onclick={() => log("cancel")}>
						取消
					</Dialog.Close>
					<Dialog.Close class={buttonVariants()} onclick={() => log("save", name)}>
						保存更改
					</Dialog.Close>
				</Dialog.Footer>
			</Dialog.Content>
		</Dialog.Root>
	</div>
{:else if demo === "drawer"}
	<div class="iq-ov-stage">
		<Drawer.Root direction={isRight ? "right" : "bottom"} onOpenChange={(next) => log("open", next)}>
			<Drawer.Trigger class={buttonVariants()} {disabled}>
				{isRight ? "打开右侧抽屉" : "打开底部抽屉"}
			</Drawer.Trigger>
			<Drawer.Content>
				<Drawer.Header>
					<Drawer.Title>{isRight ? "筛选面板" : "发布检查清单"}</Drawer.Title>
					<Drawer.Description>Valar 现有 Drawer 原语。</Drawer.Description>
				</Drawer.Header>
				<div class="iq-ov-drawer-body">
					{#each drawerSteps.slice(0, 2) as step (step.title)}
						<div class="iq-ov-drawer-step">
							<strong>{step.title}</strong>
							<span>{step.desc}</span>
						</div>
					{/each}
				</div>
				<Drawer.Footer>
					<Drawer.Close class={buttonVariants({ variant: "outline" })} onclick={() => log("cancel")}>
						取消
					</Drawer.Close>
					<Drawer.Close
						class={buttonVariants()}
						onclick={() => log("confirm", isRight ? "right" : "bottom")}
					>
						完成
					</Drawer.Close>
				</Drawer.Footer>
			</Drawer.Content>
		</Drawer.Root>
	</div>
{:else if demo === "dropdown"}
	<div class="iq-ov-stage">
		<DropdownMenu.Root onOpenChange={(next) => log("open", next)}>
			<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })} {disabled}>
				{isAction ? "更多操作" : selectedLabel}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content>
				{#each dropdownGroups as g, gi (g)}
					{#if gi > 0}
						<DropdownMenu.Separator />
					{/if}
					<DropdownMenu.Group>
						<DropdownMenu.Label>{g}</DropdownMenu.Label>
						{#each dropdownOpts.filter((x) => x.group === g) as o (o.value)}
							<DropdownMenu.Item
								disabled={o.disabled}
								variant={o.destructive ? "destructive" : "default"}
								onSelect={() => {
									if (isAction) log("action", o.value);
									else {
										selected = o.value;
										log("change", o.value);
									}
								}}
							>
								{o.label}
							</DropdownMenu.Item>
						{/each}
					</DropdownMenu.Group>
				{/each}
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</div>
{:else if demo === "hover-card"}
	<div class="iq-ov-stage">
		<HoverCard.Root>
			<HoverCard.Trigger href="#valar" onclick={(e) => e.preventDefault()}>
				@valar-design
			</HoverCard.Trigger>
			<HoverCard.Content side={isTop ? "top" : "bottom"}>
				<strong style="display:block;margin-bottom:4px">Valar Design</strong>
				<p class="iq-ov-desc">Valar 现有 Hover Card 原语。</p>
			</HoverCard.Content>
		</HoverCard.Root>
	</div>
{:else if demo === "popover"}
	<div class="iq-ov-stage">
		<Popover.Root onOpenChange={(next) => log("open", next)}>
			<Popover.Trigger class={buttonVariants({ variant: "outline" })} {disabled}>
				{isTop ? "上方气泡" : "图层参数"}
			</Popover.Trigger>
			<Popover.Content side={isTop ? "top" : "bottom"}>
				<strong style="display:block;margin-bottom:4px">尺寸与约束</strong>
				<p class="iq-ov-desc">Valar 现有 Popover 原语。</p>
			</Popover.Content>
		</Popover.Root>
	</div>
{:else}
	<div class="iq-ov-stage">
		<Tooltip.Provider>
			<div class="iq-ov-row">
				{#each tooltipSides.slice(0, caseName === "empty" ? 1 : 4) as item (item.side)}
					<Tooltip.Root>
						<Tooltip.Trigger
							class={buttonVariants({ variant: "outline" })}
							onclick={() => log("click", item.side)}
						>
							{caseName === "empty" ? "无提示按钮" : item.label}
						</Tooltip.Trigger>
						{#if caseName !== "empty"}
							<Tooltip.Content side={item.side}>{item.tip}</Tooltip.Content>
						{/if}
					</Tooltip.Root>
				{/each}
			</div>
		</Tooltip.Provider>
	</div>
{/if}
