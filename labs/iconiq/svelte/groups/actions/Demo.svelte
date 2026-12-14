<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { ButtonGroup, ButtonGroupText } from "@valar/svelte-ui/button-group";
	import { ToggleGroup, ToggleGroupItem } from "@valar/svelte-ui/toggle-group";
	import { Switch } from "@valar/svelte-ui/switch";
	import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/svelte-ui/tabs";
	import {
		Breadcrumb,
		BreadcrumbEllipsis,
		BreadcrumbItem,
		BreadcrumbLink,
		BreadcrumbList,
		BreadcrumbPage,
		BreadcrumbSeparator,
	} from "@valar/svelte-ui/breadcrumb";
	import { demo, disabled, empty, log, reference } from "../../../fixture";
	import {
		buttonGroupActions,
		caseName,
		defaultBreadcrumbTrail,
		iconBarItems,
		segmentedOptions,
		tabItems,
		wait,
		type CrumbItem,
	} from "../../../groups/actions/data";
	import "../../../groups/actions/actions.css";
	import ActionButton from "./ActionButton.svelte";
	import ActionIcon from "./ActionIcon.svelte";
	import AnimatedTabs from "./AnimatedTabs.svelte";
	import Breadcrumbs from "./Breadcrumbs.svelte";
	import FluxButton from "./FluxButton.svelte";
	import IconBar from "./IconBar.svelte";
	import RadialButton from "./RadialButton.svelte";
	import SegmentedControl from "./SegmentedControl.svelte";
	import ThemeToggle from "./ThemeToggle.svelte";

	const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
	const themeSizes = ["sm", "md", "lg"] as const;

	let saved = $state(false);
	let period = $state("week");
	let refBusy = $state(false);
	let selectedIcon = $state<string | null>(caseName === "selected" ? "search" : null);
	let isDark = $state(document.documentElement.classList.contains("dark"));
	let activeTab = $state("overview");
	let trail = $state<CrumbItem[]>(empty ? [] : defaultBreadcrumbTrail.slice());

	const orientation = caseName === "vertical" ? "vertical" : "horizontal";
	const tabVariant = caseName === "underline" ? "underline" : "pill";
	const shouldFail = caseName === "error";
	const isLoading = caseName === "loading";
	const maxItems = caseName === "expanded" ? undefined : 3;

	function toggleSaved() {
		saved = !saved;
		log("toggle", saved ? "已保存草稿" : "保存");
	}

	async function runFlux() {
		log("start", shouldFail ? "error" : "ok");
		await wait(450);
		if (shouldFail) {
			log("error", "模拟失败");
			throw new Error("simulated failure");
		}
		log("complete", "success");
	}

	async function runRefFlux() {
		refBusy = true;
		log("start", shouldFail ? "error" : "ok");
		await wait(450);
		refBusy = false;
		log(shouldFail ? "error" : "complete", shouldFail ? "模拟失败" : "success");
	}

	function onNavigateCrumb(item: CrumbItem) {
		const idx = trail.findIndex((t) => t.id === item.id);
		if (idx >= 0) {
			trail = trail.slice(0, idx + 1);
			log("navigate", item.id);
		}
	}

	function resetTrail() {
		trail = defaultBreadcrumbTrail.slice();
		log("reset", "trail");
	}
</script>

{#if demo === "button"}
	{#if reference}
		{#if caseName === "variants"}
			<div class="act-row">
				{#each variants as v (v)}
					<Button variant={v} size="sm" onclick={() => log("click", v)}>{v}</Button>
				{/each}
			</div>
		{:else}
			<div class="act-stack">
				<div class="act-row">
					<Button {disabled} onclick={() => log("click", "primary")}>新建任务</Button>
					<Button variant="outline" {disabled} onclick={toggleSaved}>
						{saved ? "已保存草稿" : "保存"}
					</Button>
				</div>
				<div class="act-row">
					<Button variant="secondary" size="sm" {disabled} onclick={() => log("click", "secondary")}>次操作</Button>
					<Button variant="link" size="sm" {disabled} onclick={() => log("click", "link")}>查看文档</Button>
				</div>
			</div>
		{/if}
	{:else if caseName === "variants"}
		<div class="act-row">
			{#each variants as v (v)}
				<ActionButton variant={v} size="sm" onclick={() => log("click", v)}>{v}</ActionButton>
			{/each}
		</div>
	{:else}
		<div class="act-stack">
			<div class="act-row">
				<ActionButton {disabled} icon="spark" onclick={() => log("click", "primary")}>新建任务</ActionButton>
				<ActionButton variant="outline" {disabled} animateSize onclick={toggleSaved}>
					{saved ? "已保存草稿" : "保存"}
				</ActionButton>
			</div>
			<div class="act-row">
				<ActionButton variant="secondary" size="sm" {disabled} onclick={() => log("click", "secondary")}>次操作</ActionButton>
				<ActionButton variant="link" size="sm" {disabled} onclick={() => log("click", "link")}>查看文档</ActionButton>
			</div>
		</div>
	{/if}
{:else if demo === "button-group"}
	{#if reference}
		<div class="act-stack">
			<ButtonGroup {orientation}>
				{#each segmentedOptions as opt (opt.value)}
					<Button
						variant={period === opt.value ? "secondary" : "outline"}
						size="sm"
						disabled={disabled || opt.disabled}
						onclick={() => {
							period = opt.value;
							log("change", opt.value);
						}}
					>
						{opt.label}
					</Button>
				{/each}
			</ButtonGroup>
			<ButtonGroup {orientation}>
				<ButtonGroupText>操作</ButtonGroupText>
				{#each buttonGroupActions as act (act.id)}
					<Button variant="outline" size="sm" {disabled} onclick={() => log("click", act.id)}>{act.label}</Button>
				{/each}
			</ButtonGroup>
		</div>
	{:else}
		<div class="act-stack">
			<SegmentedControl
				ariaLabel="统计周期"
				name="period"
				{orientation}
				{disabled}
				options={segmentedOptions}
				value={period}
				onValueChange={(next) => {
					period = next;
					log("change", next);
				}}
			/>
			<ButtonGroup {orientation} aria-label="快捷操作">
				<ButtonGroupText>操作</ButtonGroupText>
				{#each buttonGroupActions as act (act.id)}
					<Button variant="outline" size="sm" {disabled} onclick={() => log("click", act.id)}>
						{act.label}
					</Button>
				{/each}
			</ButtonGroup>
		</div>
	{/if}
{:else if demo === "flux-button"}
	{#if reference}
		<div class="act-stack">
			<Button disabled={disabled || refBusy} aria-busy={refBusy || undefined} onclick={runRefFlux}>
				{refBusy ? "处理中…" : shouldFail ? "同步配置" : "部署发布"}
			</Button>
			<span class="act-meta">现有 Button 无自动成功态与宽度过渡</span>
		</div>
	{:else}
		<div class="act-stack">
			<FluxButton
				{disabled}
				idleLabel={shouldFail ? "同步配置" : "部署发布"}
				loadingLabel="处理中…"
				successLabel="发布完成"
				successHold={900}
				onAction={runFlux}
			/>
			<span class="act-meta">{shouldFail ? "点击后模拟失败并自动回退" : "空闲 → 加载 → 成功 → 回缩"}</span>
		</div>
	{/if}
{:else if demo === "radial-button"}
	{#if reference}
		<div class="act-stack">
			<Button
				variant="outline"
				disabled={disabled || isLoading}
				aria-busy={isLoading || undefined}
				onclick={() => log("click", "radial")}
			>
				{isLoading ? "加载中…" : "立即体验"}
			</Button>
			<span class="act-meta">现有 Button 仅底色切换，无径向扩散</span>
		</div>
	{:else}
		<div class="act-stack">
			<RadialButton {disabled} loading={isLoading} onclick={() => log("click", "radial")}>
				{isLoading ? "加载中…" : "立即体验"}
			</RadialButton>
			<span class="act-meta">{isLoading ? "aria-busy=true 且锁定交互" : "悬停或聚焦触发径向填充"}</span>
		</div>
	{/if}
{:else if demo === "icon-bar"}
	{#if reference}
		<div class="act-stack">
			<ToggleGroup
				type="single"
				variant="outline"
				value={selectedIcon ?? ""}
				onValueChange={(v) => {
					const next = v || null;
					selectedIcon = next;
					log("change", next ?? "none");
				}}
			>
				{#each iconBarItems as item (item.value)}
					<ToggleGroupItem value={item.value} aria-label={item.label} disabled={disabled || item.disabled}>
						<ActionIcon name={item.icon} />
					</ToggleGroupItem>
				{/each}
			</ToggleGroup>
			<span class="act-meta">当前选中：{selectedIcon ?? "无"}</span>
		</div>
	{:else}
		<div class="act-stack">
			<IconBar
				items={iconBarItems}
				value={selectedIcon}
				{disabled}
				onValueChange={(next) => {
					selectedIcon = next;
					log("change", next ?? "none");
				}}
			/>
			<span class="act-meta">当前选中：{selectedIcon ?? "无"}</span>
		</div>
	{/if}
{:else if demo === "theme-toggle"}
	{#if reference}
		<div class="act-stack">
			<Switch
				aria-label="切换浅色与深色"
				checked={isDark}
				{disabled}
				onCheckedChange={(next) => {
					isDark = next;
					log("change", next ? "dark" : "light");
				}}
			/>
			<span class="act-meta">当前主题状态：{isDark ? "深色" : "浅色"}</span>
		</div>
	{:else if caseName === "sizes"}
		<div class="act-row">
			{#each themeSizes as sz (sz)}
				<ThemeToggle
					size={sz}
					ariaLabel={`切换主题 ${sz}`}
					pressed={isDark}
					onPressedChange={(next) => {
						isDark = next;
						log("change", `${sz}:${next ? "dark" : "light"}`);
					}}
				/>
			{/each}
		</div>
	{:else}
		<div class="act-stack">
			<ThemeToggle
				{disabled}
				pressed={isDark}
				onPressedChange={(next) => {
					isDark = next;
					log("change", next ? "dark" : "light");
				}}
			/>
			<span class="act-theme-preview">
				<ActionIcon name={isDark ? "moon" : "sun"} />
				当前主题状态：{isDark ? "深色" : "浅色"}
			</span>
		</div>
	{/if}
{:else if demo === "tabs"}
	{#if reference}
		<div style="width: 100%">
			<Tabs
				value={activeTab}
				{orientation}
				{disabled}
				onValueChange={(next) => {
					activeTab = next;
					log("change", next);
				}}
			>
				<TabsList variant={tabVariant === "underline" ? "line" : "default"}>
					{#each tabItems as tab (tab.value)}
						<TabsTrigger value={tab.value} disabled={disabled || tab.disabled}>{tab.label}</TabsTrigger>
					{/each}
				</TabsList>
				{#each tabItems as tab (tab.value)}
					<TabsContent value={tab.value}>
						<div class="act-tabs-panel">
							<p class="act-tabs-panel-title">{tab.title}</p>
							<p class="act-tabs-panel-body">{tab.body}</p>
						</div>
					</TabsContent>
				{/each}
			</Tabs>
		</div>
	{:else}
		<AnimatedTabs
			items={tabItems}
			value={activeTab}
			variant={tabVariant}
			{orientation}
			{disabled}
			onValueChange={(next) => {
				activeTab = next;
				log("change", next);
			}}
		/>
	{/if}
{:else if demo === "breadcrumbs"}
	{#if reference}
		<div class="act-stack">
			{#if trail.length === 0}
				<span class="act-meta">暂无路径层级</span>
			{:else}
				<Breadcrumb>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbLink
								href={trail[0].href}
								onclick={(e) => {
									e.preventDefault();
									trail = [trail[0]];
									log("navigate", trail[0].id);
								}}
							>
								{trail[0].label}
							</BreadcrumbLink>
						</BreadcrumbItem>
						{#if trail.length > 2}
							<BreadcrumbSeparator />
							<BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
						{/if}
						{#if trail.length > 1}
							<BreadcrumbSeparator />
							<BreadcrumbItem>
								<BreadcrumbPage>{trail[trail.length - 1].label}</BreadcrumbPage>
							</BreadcrumbItem>
						{/if}
					</BreadcrumbList>
				</Breadcrumb>
			{/if}
			<Button variant="outline" size="sm" onclick={resetTrail}>重置路径</Button>
		</div>
	{:else}
		<div class="act-stack">
			<Breadcrumbs items={trail} {maxItems} truncate onNavigate={onNavigateCrumb} />
			<ActionButton variant="outline" size="sm" onclick={resetTrail}>重置路径</ActionButton>
		</div>
	{/if}
{/if}
