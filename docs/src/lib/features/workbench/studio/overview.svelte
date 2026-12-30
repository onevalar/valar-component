<script lang="ts">
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
	import Check from "@lucide/svelte/icons/check";
	import Circle from "@lucide/svelte/icons/circle";
	import CircleCheck from "@lucide/svelte/icons/circle-check";
	import CircleDashed from "@lucide/svelte/icons/circle-dashed";
	import CircleDot from "@lucide/svelte/icons/circle-dot";
	import More from "@lucide/svelte/icons/ellipsis";
	import Info from "@lucide/svelte/icons/info";
	import PanelTop from "@lucide/svelte/icons/panel-top";
	import Plus from "@lucide/svelte/icons/plus";
	import Star from "@lucide/svelte/icons/star";
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import * as Avatar from "$lib/registry/ui/avatar/index.js";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Menu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as Radio from "$lib/registry/ui/radio-group/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { Toggle } from "$lib/registry/ui/toggle/index.js";
	import Choice from "./choice.svelte";
	import { wb } from "../copy.js";
	import type { Example } from "./canvas.js";

	let {
		example: e,
		change,
		compact = false,
	}: { example: Example; compact?: boolean; change: (patch: Partial<Example>) => void } = $props();
	let creating = $state(false);
	let project = $state("");
	let feedback = $state("");
	const items = $derived([
		{ value: "owner", label: wb("所有者", "Owner") },
		{ value: "editor", label: wb("可编辑", "Can edit") },
		{ value: "viewer", label: wb("仅查看", "Can view") },
	]);
	const tabs = $derived([
		{ key: "all", name: wb("全部", "All") },
		{ key: "mine", name: wb("我的", "Mine") },
		{ key: "closed", name: wb("已完成", "Done") },
	]);
	const tasks = $derived([
		{
			icon: CircleDot,
			title: wb("更新品牌配色", "Update brand colors"),
			who: "AL",
			color: "indigo",
		},
		{
			icon: CircleDashed,
			title: wb("检查移动端布局", "Review mobile layout"),
			who: "RK",
			color: "orange",
		},
		{
			icon: CircleCheck,
			title: wb("发布设计规范", "Publish guidelines"),
			who: "JC",
			color: "green",
		},
		{ icon: Circle, title: wb("整理图标", "Organize icons"), who: "AL", color: "blue" },
	]);
	const activeTasks = $derived(
		tasks.filter(
			(t) => e.tab === "all" || (e.tab === "mine" ? t.who === "AL" : t.icon === CircleCheck)
		)
	);
	const points = $derived(
		e.period === "week"
			? [14, 18, 16, 29, 25, 36, 31, 38, 43, 41, 56, 64, 57, 69, 73, 66, 77, 82]
			: [9, 12, 36, 25, 45, 41, 55, 38, 49, 69, 54, 63, 57, 64, 68, 82, 79, 95]
	);
	const path = $derived(
		points
			.map((n, i) => (i ? "L" : "M") + (i * 300) / (points.length - 1) + " " + (104 - n))
			.join(" ")
	);
	function submit() {
		if (!project.trim()) return;
		change({ count: Math.min(999, e.count + 1) });
		feedback = wb("已创建 ", "Created ") + project.trim();
		project = "";
		creating = false;
	}
</script>

{#snippet actions()}
	<Card.Root data-showcase="actions">
		{#if !compact}<Card.Header
				><Card.Title>{wb("按钮与操作", "Buttons & actions")}</Card.Title></Card.Header
			>{/if}
		<Card.Content class="grid gap-3">
			<div class="row">
				<Dialog.Root bind:open={creating}>
					<Dialog.Trigger>
						{#snippet child({ props })}
							<Button {...props}
								><Plus data-icon="inline-start" />{wb("新建项目", "New project")}</Button
							>
						{/snippet}
					</Dialog.Trigger>
					<Dialog.Content
						closeLabel={wb("关闭", "Close")}
						class="max-w-[min(24rem,calc(100%-2rem))]!"
					>
						<Dialog.Header>
							<Dialog.Title>{wb("新建项目", "New project")}</Dialog.Title>
							<Dialog.Description
								>{wb(
									"项目仅在预览中创建。",
									"This project stays in the preview."
								)}</Dialog.Description
							>
						</Dialog.Header>
						<form
							class="grid gap-3"
							onsubmit={(ev) => {
								ev.preventDefault();
								submit();
							}}
						>
							<Label for="new-project">{wb("项目名称", "Project name")}</Label>
							<Input id="new-project" maxlength={60} bind:value={project} placeholder="Valar" />
							<Dialog.Footer>
								<Button variant="outline" onclick={() => (creating = false)}
									>{wb("取消", "Cancel")}</Button
								>
								<Button type="submit" disabled={!project.trim()}>{wb("创建", "Create")}</Button>
							</Dialog.Footer>
						</form>
					</Dialog.Content>
				</Dialog.Root>
				<Button variant="outline" onclick={() => change({ star: !e.star })} aria-pressed={e.star}>
					<Star data-icon="inline-start" class={e.star ? "fill-current" : ""} />{e.star
						? wb("已收藏", "Saved")
						: wb("收藏", "Save")}
				</Button>
				<Menu.Root>
					<Menu.Trigger
						class={buttonVariants({ variant: "ghost", size: "icon" })}
						aria-label={wb("更多操作", "More actions")}><More /></Menu.Trigger
					>
					<Menu.Content align="end">
						<Menu.Item onSelect={() => change({ star: !e.star })}
							>{e.star ? wb("取消收藏", "Unsave") : wb("添加收藏", "Save project")}</Menu.Item
						>
						<Menu.Item onSelect={() => change({ count: Math.min(e.count + 1, 999) })}
							>{wb("复制项目", "Duplicate project")}</Menu.Item
						>
						<Menu.Separator />
						<Menu.Item disabled>{wb("转移项目", "Transfer project")}</Menu.Item>
					</Menu.Content>
				</Menu.Root>
			</div>
			{#if !compact}
				<div class="row">
					<Button
						variant="secondary"
						size="sm"
						onclick={() => (feedback = wb("已加入草稿", "Added to drafts"))}
						>{wb("保存草稿", "Save draft")}</Button
					>
					<Button
						variant="ghost"
						size="sm"
						onclick={() => {
							feedback = wb("已重置", "Reset");
							change({ count: 0, star: false });
						}}>{wb("重置", "Reset")}</Button
					>
					<Button size="sm" disabled>{wb("已归档", "Archived")}</Button>
					<Tooltip.Root>
						<Tooltip.Trigger
							class={buttonVariants({ size: "icon-sm", variant: "ghost" })}
							aria-label={wb("查看提示", "Show tip")}><Info /></Tooltip.Trigger
						>
						<Tooltip.Content
							>{wb("此处操作仅用于预览", "Changes stay in this preview")}</Tooltip.Content
						>
					</Tooltip.Root>
				</div>
			{/if}
			{#if feedback || e.count}<span role="status" class="text-xs break-words text-muted-foreground"
					>{feedback || wb("项目副本", "Project copies")} · {e.count}</span
				>{/if}
		</Card.Content>
	</Card.Root>
{/snippet}

{#snippet form()}
	<Card.Root data-showcase="form">
		<Card.Header><Card.Title>{wb("工作区设置", "Workspace settings")}</Card.Title></Card.Header>
		<Card.Content class="grid gap-4">
			<div class="grid gap-2">
				<Label for="workspace-name">{wb("工作区名称", "Workspace name")}</Label>
				<Input
					id="workspace-name"
					maxlength={120}
					value={e.name}
					oninput={(ev) => change({ name: ev.currentTarget.value, submitted: false })}
					aria-invalid={!e.name.trim()}
					placeholder={wb("输入名称", "Enter a name")}
				/>
				{#if !e.name.trim()}<p class="text-xs text-destructive">
						{wb("名称不能为空", "Name is required")}
					</p>{/if}
			</div>
			<div class="grid gap-2">
				<span class="text-[13px] font-medium">{wb("成员权限", "Member access")}</span>
				<Choice
					size="default"
					label={wb("成员权限", "Member access")}
					value={e.role}
					{items}
					class="w-full"
					onselect={(role) => change({ role: role as Example["role"], submitted: false })}
				/>
			</div>
			<div class="row">
				<Checkbox
					id="notify"
					checked={e.check}
					onCheckedChange={(check) => change({ check, submitted: false })}
				/>
				<Label for="notify">{wb("通知所有成员", "Notify all members")}</Label>
			</div>
		</Card.Content>
		<Card.Footer class="flex flex-wrap items-center justify-between gap-2 border-t">
			<Avatar.Group aria-label={wb("团队成员", "Team members")}>
				{#each tasks.slice(0, 3) as person (person.who)}
					<Avatar.Root size="sm"
						><Avatar.Fallback
							style={`background:color-mix(in srgb, var(--${person.color}) 18%,var(--card));color:var(--card-foreground)`}
							>{person.who}</Avatar.Fallback
						></Avatar.Root
					>
				{/each}
			</Avatar.Group>
			<Button
				size="sm"
				disabled={!e.name.trim() || e.submitted}
				onclick={() => change({ submitted: true })}
			>
				{#if e.submitted}<Check />{wb("已保存", "Saved")}{:else}{wb(
						"保存设置",
						"Save settings"
					)}{/if}
			</Button>
		</Card.Footer>
	</Card.Root>
{/snippet}

{#snippet chart()}
	<Card.Root data-showcase="chart">
		<Card.Header>
			<Card.Title>{wb("访问趋势", "Page views")}</Card.Title>
			<Card.Action>
				<ButtonGroup.Root aria-label={wb("统计周期", "Time period")}>
					{#each ["week", "month"] as time (time)}
						<Button
							size="xs"
							variant={e.period === time ? "secondary" : "outline"}
							aria-pressed={e.period === time}
							onclick={() => change({ period: time as Example["period"] })}
							>{time === "week" ? wb("周", "Week") : wb("月", "Month")}</Button
						>
					{/each}
				</ButtonGroup.Root>
			</Card.Action>
		</Card.Header>
		<Card.Content>
			<div class="flex flex-wrap items-center gap-2">
				<strong class="text-[28px] leading-tight font-semibold tracking-tight tabular-nums"
					>{e.period === "week" ? "12,480" : "53,248"}</strong
				>
				<span
					class="inline-flex items-center rounded-full bg-success/15 px-1.5 py-0.5 text-xs font-medium text-foreground"
					><ArrowUpRight class="size-3.5 text-success" />{e.period === "week"
						? "18.6%"
						: "24.1%"}</span
				>
			</div>
			<svg
				role="img"
				aria-label={wb("访问趋势折线图", "Views over time")}
				viewBox="0 0 300 110"
				preserveAspectRatio="none"
				class="mt-2 h-24 w-full overflow-visible"
			>
				<defs
					><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"
						><stop stop-color="var(--chart-1)" stop-opacity=".24" /><stop
							offset="1"
							stop-color="var(--chart-1)"
							stop-opacity=".01"
						/></linearGradient
					></defs
				>
				{#each [20, 60, 100] as y (y)}<line
						x1="0"
						x2="300"
						y1={y}
						y2={y}
						stroke="var(--border)"
						stroke-dasharray="3 4"
					/>{/each}
				<path d={path + " L300 110 H0 Z"} fill="url(#area)" />
				<path
					d={path}
					fill="none"
					stroke="var(--chart-1)"
					stroke-linejoin="round"
					stroke-linecap="round"
					stroke-width="2.25"
					vector-effect="non-scaling-stroke"
				/>
			</svg>
			<div class="mt-1 flex justify-between text-xs text-muted-foreground">
				{#each e.period === "week" ? ["12/24", "12/26", "12/28", "12/30"] : ["12/01", "12/10", "12/20", "12/30"] as date (date)}<span
						>{date}</span
					>{/each}
			</div>
		</Card.Content>
	</Card.Root>
{/snippet}

{#snippet options()}
	<Card.Root data-showcase="controls">
		{#if !compact}<Card.Header><Card.Title>{wb("偏好设置", "Preferences")}</Card.Title></Card.Header
			>{/if}
		<Card.Content class="grid gap-4">
			<div class="row justify-between">
				<Label for="notifications">{wb("桌面通知", "Desktop notifications")}</Label>
				<Switch
					id="notifications"
					checked={e.notifications}
					onCheckedChange={(notifications) => change({ notifications })}
				/>
			</div>
			<div class="row justify-between">
				<Label for="email">{wb("每周摘要", "Weekly digest")}</Label>
				<Switch id="email" checked={e.email} onCheckedChange={(email) => change({ email })} />
			</div>
			{#if !compact}
				<Separator />
				<Radio.Root
					class="flex flex-wrap items-center gap-4"
					orientation="horizontal"
					aria-label={wb("可见性", "Visibility")}
					value={e.radio}
					onValueChange={(radio) => {
						if (radio) change({ radio: radio as Example["radio"] });
					}}
				>
					<div class="row">
						<Radio.Item value="private" id="private" /><Label for="private"
							>{wb("仅团队", "Team only")}</Label
						>
					</div>
					<div class="row">
						<Radio.Item value="public" id="public" /><Label for="public"
							>{wb("公开", "Public")}</Label
						>
					</div>
				</Radio.Root>
			{/if}
			<div class="grid gap-2">
				<div class="row justify-between text-[13px]">
					<span>{wb("音量", "Volume")}</span><span class="text-muted-foreground tabular-nums"
						>{e.progress}%</span
					>
				</div>
				<Slider
					type="single"
					aria-label={wb("音量", "Volume")}
					value={e.progress}
					onValueChange={(progress) => change({ progress })}
				/>
			</div>
		</Card.Content>
	</Card.Root>
{/snippet}

{#snippet tasksCard()}
	<Card.Root data-showcase="tabs">
		<Card.Header
			><Card.Title>{wb("项目任务", "Project tasks")}</Card.Title>
			<Card.Action><Badge variant="secondary">{activeTasks.length}</Badge></Card.Action>
		</Card.Header>
		<Card.Content class="grid gap-3">
			<Tabs.Root value={e.tab} onValueChange={(tab) => change({ tab: tab as Example["tab"] })}>
				<Tabs.List aria-label={wb("任务筛选", "Filter tasks")}>
					{#each tabs as tab (tab.key)}<Tabs.Trigger value={tab.key}>{tab.name}</Tabs.Trigger
						>{/each}
				</Tabs.List>
				{#each tabs as tab (tab.key)}
					<Tabs.Content value={tab.key}>
						<div class="grid h-[144px] content-start divide-y divide-border">
							{#each activeTasks as task (task.title)}
								{@const Icon = task.icon}
								<div class="flex h-9 min-w-0 items-center gap-2 text-[13px]">
									<Icon class="size-3.5 shrink-0" style={`color:var(--${task.color})`} />
									<span class="min-w-0 flex-1 truncate">{task.title}</span>
									<span class="text-xs text-muted-foreground">{task.who}</span>
								</div>
							{/each}
						</div>
					</Tabs.Content>
				{/each}
			</Tabs.Root>
			<Progress aria-label={wb("项目进度", "Project progress")} value={e.progress} />
		</Card.Content>
	</Card.Root>
{/snippet}

{#snippet typeCard()}
	<Card.Root data-showcase="typography">
		<Card.Header><Card.Title>{wb("排版与标签", "Type & badges")}</Card.Title></Card.Header>
		<Card.Content class="grid gap-2">
			<h2 class="text-xl font-semibold tracking-tight break-all">{e.name || "Valar Studio"}</h2>
			<p class="text-lg font-medium">{wb("设计系统", "Design system")}</p>
			<p class="text-base">{wb("从想法到交付", "From idea to delivery")}</p>
			<p class="text-sm text-muted-foreground">
				{wb("在真实界面中检验每个细节。", "Review the details in context.")}
			</p>
			<div class="row mt-1">
				<Badge>{wb("设计", "Design")}</Badge><Badge variant="secondary">{wb("开发", "Build")}</Badge
				>
				<Badge variant="outline">{wb("测试", "Test")}</Badge><Badge variant="destructive"
					>{wb("紧急", "Urgent")}</Badge
				>
			</div>
		</Card.Content>
	</Card.Root>
{/snippet}

{#snippet surfaces()}
	<Card.Root data-showcase="feedback">
		<Card.Header><Card.Title>{wb("浮层与反馈", "Overlays & feedback")}</Card.Title></Card.Header>
		<Card.Content class="grid gap-4">
			<div class="row">
				<Popover.Root>
					<Popover.Trigger class={buttonVariants({ size: "sm", variant: "outline" })}
						><PanelTop />{wb("项目详情", "Project details")}</Popover.Trigger
					>
					<Popover.Content class="w-56" align="start">
						<div class="grid gap-2">
							<strong class="text-sm break-all">{e.name || "Valar"}</strong>
							<p class="text-xs text-muted-foreground">
								{wb("项目完成度", "Completion")} · {e.progress}%
							</p>
							<Progress value={e.progress} aria-label={wb("项目完成度", "Completion")} />
						</div>
					</Popover.Content>
				</Popover.Root>
				<Toggle
					aria-label={wb("收藏项目", "Favorite")}
					pressed={e.star}
					onPressedChange={(star) => change({ star })}
					><Star class={e.star ? "fill-current" : ""} /></Toggle
				>
			</div>
			<Alert.Root role="group">
				<Alert.Title
					>{e.notifications
						? wb("通知已开启", "Notifications on")
						: wb("通知已关闭", "Notifications off")}</Alert.Title
				>
				<Alert.Description
					>{wb("可在偏好设置里切换。", "Change this in Preferences.")}</Alert.Description
				>
			</Alert.Root>
		</Card.Content>
	</Card.Root>
{/snippet}

{#if compact}
	<div class="sample">
		<div class="samples">
			<div class="stack">
				{@render form()}
				{@render actions()}
			</div>
			<div class="stack">
				{@render chart()}
				{@render options()}
			</div>
		</div>
	</div>
{:else}
	<div class="gallery">
		<div class="stack">
			{@render actions()}
			{@render options()}
			{@render surfaces()}
		</div>
		<div class="stack">
			{@render form()}
			{@render typeCard()}
		</div>
		<div class="stack">
			{@render chart()}
			{@render tasksCard()}
		</div>
	</div>
{/if}

<style>
	.sample {
		display: grid;
		min-height: calc(100dvh - 56px);
		align-items: center;
		padding-block: 6px;
	}
	.samples {
		display: grid;
		width: 100%;
		max-width: 790px;
		margin: auto;
		gap: calc(5 * var(--spacing));
		grid-template-columns: repeat(2, minmax(0, 1fr));
		align-items: start;
		overflow-wrap: anywhere;
	}
	@media (max-width: 679px) {
		.sample {
			align-items: start;
			padding: 0;
		}
		.samples {
			max-width: 420px;
			grid-template-columns: minmax(0, 1fr);
			gap: calc(3 * var(--spacing));
		}
		.samples :global([data-showcase="form"]) {
			order: -1;
		}
	}

	.gallery {
		display: grid;
		gap: calc(4 * var(--spacing));
		grid-template-columns: minmax(0, 1fr);
		align-items: start;
		overflow-wrap: anywhere;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: calc(2 * var(--spacing));
	}
	.stack {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: inherit;
	}
	@media (max-width: 679px) {
		.stack {
			display: contents;
		}
		.gallery :global([data-showcase="actions"]) {
			order: -2;
		}
		.gallery :global([data-showcase="form"]) {
			order: -1;
		}
	}
	@media (min-width: 680px) {
		.gallery {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.gallery .stack:last-child {
			grid-column: 1/-1;
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (min-width: 1000px) {
		.gallery {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.gallery .stack:last-child {
			grid-column: auto;
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
