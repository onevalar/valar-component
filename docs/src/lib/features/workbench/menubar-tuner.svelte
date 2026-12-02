<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { NativeSelect, NativeSelectOption } from "$lib/registry/ui/native-select/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { MENUBAR_SPEC } from "./menubar-tuning.js";
	import type { Snippet } from "svelte";

	type Pane = "current" | "before";
	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	let menus = $state({ current: "", before: "" });
	let sheets = $state({ current: false, before: false });
	let statusBar = $state({ current: true, before: true });
	let zoom = $state({ current: "100", before: "100" });
	let message = $state({
		current: wb("尚未执行操作", "No action taken yet"),
		before: wb("尚未执行操作", "No action taken yet"),
	});
	let canvases = $state<Record<Pane, HTMLElement | null>>({ current: null, before: null });
	let widths = $state({ current: 0, before: 0 });
	const actions = [
		{
			label: wb("新建文稿", "New document"),
			feedback: wb("已新建本地文稿", "Local document created"),
		},
		{
			label: wb("保存副本", "Save a copy"),
			feedback: wb("已在画布中保存副本", "Copy saved in this canvas"),
		},
	] as const;
</script>

{#snippet canvas(pane: Pane)}
	<div
		class="menubar-canvas"
		bind:this={canvases[pane]}
		bind:clientWidth={widths[pane]}
		data-menubar-canvas
	>
		<p class="mb-4 text-sm text-muted-foreground">
			{wb(
				"本地文稿 · 桌面菜单支持方向键与悬停切换；窄画布使用操作抽屉。",
				"Local document · Use arrow keys or hover in the desktop menu. Narrow canvases use an action drawer.",
			)}
		</p>
		{#if widths[pane] >= 632}
			<div class="desktop-menu min-w-0">
				<Menubar.Root
					value={menus[pane]}
					onValueChange={(value) => (menus[pane] = value)}
					aria-label={wb("文稿操作菜单", "Document actions menu")}
				>
					<Menubar.Menu value="file">
						<Menubar.Trigger>{wb("文件", "File")}</Menubar.Trigger>
						<Menubar.Content
							portalProps={{ disabled: true }}
							strategy="absolute"
							collisionBoundary={canvases[pane] ?? []}
							collisionPadding={12}
							trapFocus={false}
							preventScroll={false}
						>
							<Menubar.Group>
								<Menubar.GroupHeading>{wb("本地文稿", "Local document")}</Menubar.GroupHeading>
								{#each actions as action (action.label)}
									<Menubar.Item onSelect={() => (message[pane] = action.feedback)}
										><FileTextIcon />{action.label}</Menubar.Item
									>
								{/each}
								<Menubar.Item disabled>{wb("打印（不可用）", "Print (unavailable)")}</Menubar.Item>
								<Menubar.Sub>
									<Menubar.SubTrigger>{wb("打开最近文稿", "Open recent")}</Menubar.SubTrigger>
									<Menubar.SubContent
										portalProps={{ disabled: true }}
										side={widths[pane] < 760 ? "bottom" : "right"}
										align={widths[pane] < 760 ? "end" : "start"}
										strategy="absolute"
										collisionBoundary={canvases[pane] ?? []}
										collisionPadding={12}
									>
										<Menubar.Item
											onSelect={() =>
												(message[pane] = wb("已打开：设计说明", "Opened: Design notes"))}
											>{wb("设计说明", "Design notes")}</Menubar.Item
										>
										<Menubar.Item
											onSelect={() =>
												(message[pane] = wb("已打开：会议记录", "Opened: Meeting notes"))}
											>{wb("会议记录", "Meeting notes")}</Menubar.Item
										>
									</Menubar.SubContent>
								</Menubar.Sub>
							</Menubar.Group>
						</Menubar.Content>
					</Menubar.Menu>
					<Menubar.Menu value="edit">
						<Menubar.Trigger>{wb("编辑", "Edit")}</Menubar.Trigger>
						<Menubar.Content
							portalProps={{ disabled: true }}
							strategy="absolute"
							collisionBoundary={canvases[pane] ?? []}
							collisionPadding={12}
							trapFocus={false}
							preventScroll={false}
						>
							<Menubar.Item
								onSelect={() =>
									(message[pane] = wb(
										"已复制文稿标题（本地模拟）",
										"Document title copied (local simulation)",
									))}>{wb("复制标题", "Copy title")}</Menubar.Item
							>
							<Menubar.Item
								inset
								onSelect={() =>
									(message[pane] = wb("已选中全部文稿内容", "Selected all document content"))}
								>{wb("全选文稿", "Select entire document")}</Menubar.Item
							>
							<Menubar.Item disabled
								>{wb("撤销（暂无操作）", "Undo (nothing to undo)")}</Menubar.Item
							>
						</Menubar.Content>
					</Menubar.Menu>
					<Menubar.Menu value="view">
						<Menubar.Trigger>{wb("视图", "View")}</Menubar.Trigger>
						<Menubar.Content
							portalProps={{ disabled: true }}
							strategy="absolute"
							collisionBoundary={canvases[pane] ?? []}
							collisionPadding={12}
							trapFocus={false}
							preventScroll={false}
						>
							<Menubar.CheckboxItem bind:checked={statusBar[pane]}
								>{wb("显示状态栏", "Show status bar")}</Menubar.CheckboxItem
							>
							<Menubar.Separator />
							<Menubar.RadioGroup bind:value={zoom[pane]}>
								<Menubar.GroupHeading inset>{wb("文稿缩放", "Document zoom")}</Menubar.GroupHeading>
								<Menubar.RadioItem value="100">100%</Menubar.RadioItem>
								<Menubar.RadioItem value="125">125%</Menubar.RadioItem>
								<Menubar.RadioItem value="150" disabled
									>{wb("150%（不可用）", "150% (unavailable)")}</Menubar.RadioItem
								>
							</Menubar.RadioGroup>
						</Menubar.Content>
					</Menubar.Menu>
				</Menubar.Root>
			</div>
		{:else}
			<div class="mobile-menu">
				<Sheet.Root bind:open={sheets[pane]}>
					<Sheet.Trigger class={buttonVariants({ variant: "outline" })}
						>{wb("文件／编辑／视图", "File / Edit / View")}</Sheet.Trigger
					>
					<Sheet.Content portalProps={{ disabled: true }} side="left" class="overflow-y-auto">
						<Sheet.Header>
							<Sheet.Title>{wb("文稿操作", "Document actions")}</Sheet.Title>
							<Sheet.Description
								>{wb(
									"与桌面菜单相同的本地操作，不执行网络请求。",
									"The same local actions as the desktop menu. No network requests are made.",
								)}</Sheet.Description
							>
						</Sheet.Header>
						<div class="grid min-w-0 gap-4 px-4 pb-6">
							<section class="grid gap-2" aria-label={wb("文件", "File")}>
								<h3 class="text-sm font-medium">{wb("文件", "File")}</h3>
								{#each actions as action (action.label)}<Button
										variant="outline"
										onclick={() => (message[pane] = action.feedback)}>{action.label}</Button
									>{/each}
								<Button variant="outline" disabled
									>{wb("打印（不可用）", "Print (unavailable)")}</Button
								>
								{#each [wb("设计说明", "Design notes"), wb("会议记录", "Meeting notes")] as title (title)}<Button
										variant="ghost"
										onclick={() =>
											(message[pane] = workbenchChinese()
												? `已打开：${title}`
												: `Opened: ${title}`)}>{wb("打开：", "Open: ")}{title}</Button
									>{/each}
							</section>
							<section class="grid gap-2" aria-label={wb("编辑", "Edit")}>
								<h3 class="text-sm font-medium">{wb("编辑", "Edit")}</h3>
								<Button
									variant="outline"
									onclick={() =>
										(message[pane] = wb(
											"已复制文稿标题（本地模拟）",
											"Document title copied (local simulation)",
										))}>{wb("复制标题", "Copy title")}</Button
								>
								<Button
									variant="outline"
									onclick={() =>
										(message[pane] = wb("已选中全部文稿内容", "Selected all document content"))}
									>{wb("全选文稿", "Select entire document")}</Button
								>
								<Button variant="outline" disabled
									>{wb("撤销（暂无操作）", "Undo (nothing to undo)")}</Button
								>
							</section>
							<section class="grid gap-3" aria-label={wb("视图", "View")}>
								<h3 class="text-sm font-medium">{wb("视图", "View")}</h3>
								<label for={`${id}-${pane}-status-bar`} class="flex items-center gap-2 text-sm">
									<Checkbox id={`${id}-${pane}-status-bar`} bind:checked={statusBar[pane]} />
									<span>{wb("显示状态栏", "Show status bar")}</span>
								</label>
								<label class="grid gap-2 text-sm" for={`${id}-${pane}-zoom`}
									>{wb("文稿缩放", "Document zoom")}</label
								>
								<NativeSelect id={`${id}-${pane}-zoom`} size="sm" bind:value={zoom[pane]}>
									<NativeSelectOption value="100">100%</NativeSelectOption>
									<NativeSelectOption value="125">125%</NativeSelectOption>
									<NativeSelectOption value="150" disabled
										>{wb("150%（不可用）", "150% (unavailable)")}</NativeSelectOption
									>
								</NativeSelect>
							</section>
							<p role="status" class="text-sm text-muted-foreground">{message[pane]}</p>
						</div>
					</Sheet.Content>
				</Sheet.Root>
			</div>
		{/if}
		<div class={["min-w-0 rounded-lg border p-4", widths[pane] >= 632 ? "mt-80" : "mt-6"]}>
			<h3 class="font-medium">{wb("设计说明", "Design notes")}</h3>
			<p class="mt-2 text-sm text-muted-foreground">
				{wb(
					"所有操作仅改变所属画布的演示状态。",
					"Actions change only the state of the current pane.",
				)}
			</p>
			<p role="status" class="mt-3 text-sm">
				{message[pane]}
				{wb("· 文稿缩放", "· Document zoom")}
				{zoom[pane]}%
			</p>
			{#if statusBar[pane]}<p class="mt-2 text-xs text-muted-foreground">
					{wb("状态栏 · 本地文稿 · 已就绪", "Status bar · Local document · Ready")}
				</p>{/if}
		</div>
	</div>
{/snippet}

<ComponentTuner spec={MENUBAR_SPEC} {canvas}>{@render children()}</ComponentTuner>

<style>
	.menubar-canvas {
		position: relative;
		min-width: 0;
		min-height: 760px;
		padding: 20px 16px;
		/* A fixed Sheet and its disabled portal remain in this pane, not over the editor. */
		transform: translateZ(0);
		isolation: isolate;
	}
</style>
