<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import AppSidebar from "$lib/registry/blocks/sidebar-07/components/app-sidebar.svelte";
	import { IsMobile } from "$lib/registry/hooks/is-mobile.svelte.js";

	const mobile = new IsMobile();
	let side = $state<"left" | "right">("left");
	let variant = $state<"sidebar" | "floating" | "inset">("sidebar");
	let collapsible = $state<"offcanvas" | "icon" | "none">("icon");
</script>

<div data-sidebar-preview data-side={side} data-variant={variant} data-collapsible={collapsible}>
	<!-- Only a deliberate scenario change remounts the shell; geometry/theme messages do not. -->
	{#key `${side}:${variant}:${collapsible}`}
		<Sidebar.Provider
			persistState={false}
			class={side === "right" ? "flex-row-reverse" : undefined}
		>
			<AppSidebar
				{side}
				{variant}
				{collapsible}
				chinese={workbenchChinese()}
				mobileTitle={wb("侧边栏", "Sidebar")}
				mobileCloseLabel={wb("关闭", "Close")}
				mobileDescription={wb("显示移动端侧边栏。", "Mobile sidebar navigation.")}
			/>
			<Sidebar.Inset>
				<header class="flex min-h-16 shrink-0 flex-wrap items-center gap-2 border-b px-4 py-3">
					<Sidebar.Trigger label={wb("切换侧边栏", "Toggle sidebar")} />
					<div>
						<h1 class="text-sm font-medium">{wb("项目工作台", "Project workspace")}</h1>
						<p class="text-xs text-muted-foreground" data-testid="sidebar-viewport">
							{mobile.current
								? wb("移动预览（≤767px）", "Mobile preview (≤767px)")
								: wb("桌面预览（≥768px）", "Desktop preview (≥768px)")}
						</p>
					</div>
				</header>
				<section
					class="flex flex-col gap-4 p-4"
					aria-label={wb("侧边栏预览场景", "Sidebar preview scenario")}
				>
					<div class="flex flex-wrap gap-3 text-xs">
						<label class="grid gap-1">
							{wb("位置", "Position")}
							<select bind:value={side} class="rounded-md border bg-background p-1.5">
								<option value="left">{wb("左侧", "Left")}</option>
								<option value="right">{wb("右侧", "Right")}</option>
							</select>
						</label>
						<label class="grid gap-1">
							{wb("外观", "Appearance")}
							<select bind:value={variant} class="rounded-md border bg-background p-1.5">
								<option value="sidebar">Sidebar</option>
								<option value="floating">Floating</option>
								<option value="inset">Inset</option>
							</select>
						</label>
						<label class="grid gap-1">
							{wb("折叠方式", "Collapse mode")}
							<select bind:value={collapsible} class="rounded-md border bg-background p-1.5">
								<option value="offcanvas">Offcanvas</option>
								<option value="icon">Icon</option>
								<option value="none">None</option>
							</select>
						</label>
					</div>
					<p class="text-xs text-muted-foreground">
						{wb(
							"以上仅切换真实应用场景，不保存为样式参数。Ctrl／⌘+B 或左上角按钮切换侧栏；None 模式不使用移动抽屉。",
							"These controls switch preview scenarios, not saved styles. Toggle the sidebar with Ctrl/⌘+B or the upper-left button. None mode does not use the mobile drawer.",
						)}
					</p>
					<section class="rounded-lg border p-4" aria-labelledby="sidebar-project-heading">
						<h2 id="sidebar-project-heading" class="font-medium">
							{wb("数据加载", "Data loading")}
						</h2>
						<p class="mt-2 text-sm text-muted-foreground">
							{wb(
								"使用侧栏项目导航、折叠菜单及账户菜单，检查真实键盘、提示与弹层。预览不会保存侧栏展开状态。",
								"Try the project navigation, collapsible menus, and account menu to check keyboard access, tooltips, and popups. The preview does not persist the expanded state.",
							)}
						</p>
						<button
							type="button"
							class="mt-4 rounded-md border px-3 py-2 text-sm"
							data-testid="sidebar-main-action"
						>
							{wb("主内容操作", "Main content action")}
						</button>
					</section>
				</section>
			</Sidebar.Inset>
		</Sidebar.Provider>
	{/key}
</div>
