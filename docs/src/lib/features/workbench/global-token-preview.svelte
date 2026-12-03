<!-- Localized Linear-style workspace preview canvas for the Global Style Tuner. -->
<script lang="ts">
	import CheckCircle2Icon from "@lucide/svelte/icons/check-circle-2";
	import CircleDashedIcon from "@lucide/svelte/icons/circle-dashed";
	import CircleDotIcon from "@lucide/svelte/icons/circle-dot";
	import FolderKanbanIcon from "@lucide/svelte/icons/folder-kanban";
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import PlayIcon from "@lucide/svelte/icons/play";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import RotateCcwIcon from "@lucide/svelte/icons/rotate-ccw";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import { wb } from "./copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { NativeSelect, NativeSelectOption } from "$lib/registry/ui/native-select/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";

	let autoArchive = $state(true);
	let motionPlayed = $state(false);
	let activeNav = $state<"inbox" | "issues" | "projects" | "settings">("issues");

	const navItems = $derived([
		{ id: "inbox" as const, icon: InboxIcon, label: wb("收件箱", "Inbox"), count: 4 },
		{ id: "issues" as const, icon: CircleDotIcon, label: wb("我的事项", "My issues"), count: 12 },
		{ id: "projects" as const, icon: FolderKanbanIcon, label: wb("项目进度", "Projects") },
		{ id: "settings" as const, icon: SettingsIcon, label: wb("团队设置", "Settings") },
	]);

	const issues = $derived([
		{
			id: "VAL-128",
			title: wb("统一输入框组与按钮高度档位", "Align input group heights with button tiers"),
			status: "progress" as const,
			label: wb("规范", "Design"),
			dot: "var(--blue)",
		},
		{
			id: "VAL-129",
			title: wb("优化深色模式浮层描边对比度", "Refine dark surface border contrast"),
			status: "done" as const,
			label: wb("已完成", "Done"),
			dot: "var(--green)",
		},
		{
			id: "VAL-130",
			title: wb("检查窄屏表单与标签换行间距", "Audit narrow viewport form spacing"),
			status: "todo" as const,
			label: wb("高优先", "Urgent"),
			dot: "var(--orange)",
		},
		{
			id: "VAL-131",
			title: wb("修复卡片头部操作按钮溢出问题", "Fix card header action width"),
			status: "blocked" as const,
			label: wb("阻塞", "Blocked"),
			dot: "var(--red)",
		},
	]);

	const motionTiers = $derived([
		{
			name: wb("快 · 提示与菜单", "Fast · Menus & tips"),
			cls: "duration-fast",
			tag: "fast",
		},
		{
			name: wb("中 · 面板与展开", "Normal · Panels"),
			cls: "duration-normal",
			tag: "normal",
		},
		{
			name: wb("慢 · 大范围过渡", "Slow · Large transitions"),
			cls: "duration-slow",
			tag: "slow",
		},
	]);
</script>

<div class="flex flex-col gap-5">
	<!-- 1. Linear-inspired workspace shell & issue list -->
	<div class="overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xs">
		<div class="grid md:grid-cols-[188px_minmax(0,1fr)]">
			<nav
				aria-label={wb("预览工作区导航", "Preview workspace navigation")}
				class="flex flex-row gap-1 overflow-x-auto border-b border-sidebar-border bg-sidebar p-2.5 text-sidebar-foreground md:flex-col md:border-r md:border-b-0"
			>
				<div class="mb-1 hidden items-center gap-2 px-2 py-1 md:flex">
					<span class="size-2.5 rounded-full bg-sidebar-primary" aria-hidden="true"></span>
					<span class="text-xs font-semibold tracking-tight">Valar Studio</span>
				</div>
				{#each navItems as item (item.id)}
					{@const Icon = item.icon}
					<button
						type="button"
						onclick={() => (activeNav = item.id)}
						class={[
							"flex h-7 shrink-0 items-center justify-between gap-2 rounded-md px-2 text-xs font-medium transition-colors",
							activeNav === item.id
								? "bg-sidebar-accent text-sidebar-accent-foreground"
								: "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
						]}
					>
						<span class="flex items-center gap-2">
							<Icon class="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
							{item.label}
						</span>
						{#if item.count}
							<span class="text-[11px] text-muted-foreground tabular-nums">{item.count}</span>
						{/if}
					</button>
				{/each}
			</nav>

			<div class="flex min-w-0 flex-col">
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
					<div class="flex items-center gap-2">
						<h3 class="text-base font-semibold tracking-tight">
							{wb("本周事项", "Active issues")}
						</h3>
						<Badge variant="secondary" class="tabular-nums">4</Badge>
					</div>
					<div class="flex items-center gap-2">
						<Button variant="outline" size="sm">{wb("筛选", "Filter")}</Button>
						<Button size="sm">
							<PlusIcon class="size-3.5" aria-hidden="true" />
							{wb("新建事项", "New issue")}
						</Button>
					</div>
				</div>

				<div class="divide-y divide-border">
					{#each issues as item (item.id)}
						<div
							class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-accent/50"
						>
							<div class="flex min-w-0 items-center gap-2.5">
								{#if item.status === "done"}
									<CheckCircle2Icon class="size-4 shrink-0 text-[color:var(--green)]" aria-hidden="true" />
								{:else if item.status === "progress"}
									<CircleDotIcon class="size-4 shrink-0 text-[color:var(--yellow)]" aria-hidden="true" />
								{:else}
									<CircleDashedIcon class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
								{/if}
								<span class="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
									{item.id}
								</span>
								<span class="truncate font-medium text-foreground">{item.title}</span>
							</div>
							<span
								class="inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-xs text-muted-foreground"
							>
								<span
									class="size-2 rounded-full"
									style:background-color={item.dot}
									aria-hidden="true"
								></span>
								{item.label}
							</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>

	<!-- 2. Form controls, typography scale & semantic status -->
	<div class="grid gap-5 xl:grid-cols-2">
		<div class="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs">
			<div>
				<h3 class="text-lg font-semibold tracking-tight">{wb("表单与控件圆角", "Forms & control geometry")}</h3>
				<p class="mt-0.5 text-xs text-muted-foreground">
					{wb("检验基础圆角、边框粗细、焦点内描边与语义反馈色。", "Verify base radius, borders, focus rings, and semantic status.")}
				</p>
			</div>

			<div class="grid gap-3">
				<label class="grid gap-1.5 text-xs font-medium text-foreground">
					{wb("工作区名称", "Workspace name")}
					<Input value="Valar Design System" aria-label={wb("工作区名称", "Workspace name")} />
				</label>
				<div class="grid gap-3 sm:grid-cols-2">
					<label class="grid gap-1.5 text-xs font-medium text-foreground">
						{wb("默认优先级", "Default priority")}
						<NativeSelect value="high" aria-label={wb("默认优先级", "Default priority")}>
							<NativeSelectOption value="urgent">{wb("紧急", "Urgent")}</NativeSelectOption>
							<NativeSelectOption value="high">{wb("高优先", "High")}</NativeSelectOption>
							<NativeSelectOption value="medium">{wb("中优先", "Medium")}</NativeSelectOption>
						</NativeSelect>
					</label>
					<div class="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/35 px-3 py-2">
						<span class="text-xs font-medium text-foreground">
							{wb("自动归档", "Auto archive")}
						</span>
						<Switch bind:checked={autoArchive} aria-label={wb("自动归档", "Auto archive")} />
					</div>
				</div>
			</div>

			<div class="flex flex-wrap gap-2 border-t border-border pt-3.5">
				<span
					class="inline-flex h-6 items-center rounded-full bg-info px-2.5 text-xs font-medium text-info-foreground"
				>
					{wb("信息提示", "Info")}
				</span>
				<span
					class="inline-flex h-6 items-center rounded-full bg-success px-2.5 text-xs font-medium text-success-foreground"
				>
					{wb("构建通过", "Success")}
				</span>
				<span
					class="inline-flex h-6 items-center rounded-full bg-warning px-2.5 text-xs font-medium text-warning-foreground"
				>
					{wb("待复核", "Warning")}
				</span>
				<span
					class="inline-flex h-6 items-center rounded-full bg-destructive px-2.5 text-xs font-medium text-destructive-foreground"
				>
					{wb("校验失败", "Error")}
				</span>
			</div>
		</div>

		<div class="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs">
			<div class="space-y-3">
				<h3 class="text-lg font-semibold tracking-tight">{wb("字号阶梯与动效", "Typography & motion")}</h3>
				<div class="space-y-2 border-b border-border pb-3.5">
					<p class="text-xl font-semibold tracking-tight">{wb("标题字号 · text-xl", "Heading · text-xl")}</p>
					<p class="text-base font-medium">{wb("卡片与模块标题 · text-base", "Section title · text-base")}</p>
					<p class="text-sm text-foreground/85">{wb("标准界面正文与输入内容 · text-sm", "Standard interface body · text-sm")}</p>
					<p class="text-xs text-muted-foreground">{wb("辅助说明与等宽数字 12,480 · text-xs", "Caption & tabular 12,480 · text-xs")}</p>
				</div>
			</div>

			<div class="space-y-2.5">
				<div class="flex items-center justify-between gap-2">
					<span class="text-xs font-medium text-muted-foreground">
						{wb("全局动效档位对比", "Global motion tiers")}
					</span>
					<Button
						size="xs"
						variant="outline"
						aria-pressed={motionPlayed}
						onclick={() => (motionPlayed = !motionPlayed)}
					>
						{#if motionPlayed}
							<RotateCcwIcon class="size-3" aria-hidden="true" />
							{wb("收回", "Reset")}
						{:else}
							<PlayIcon class="size-3" aria-hidden="true" />
							{wb("播放动效", "Play")}
						{/if}
					</Button>
				</div>
				{#each motionTiers as row (row.tag)}
					<div class="flex items-center gap-3 text-xs">
						<span class="w-28 shrink-0 truncate text-muted-foreground">{row.name}</span>
						<div class="relative h-6 flex-1 overflow-hidden rounded-md border border-border bg-muted/60">
							<div
								data-slot="motion-preview-dot"
								class={[
									"absolute top-1/2 h-4 w-8 -translate-y-1/2 rounded-sm bg-primary transition-[left]",
									row.cls,
									motionPlayed ? "left-[calc(100%-2.25rem)] ease-enter" : "left-1 ease-exit",
								]}
							></div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>
