<script lang="ts">
	import { Alert as RefAlert, AlertTitle as RefAlertTitle, AlertDescription as RefAlertDescription } from "@valar/svelte-ui/alert";
	import { Avatar as RefAvatar, AvatarImage as RefAvatarImage, AvatarFallback as RefAvatarFallback, AvatarBadge as RefAvatarBadge, AvatarGroup as RefAvatarGroup, AvatarGroupCount as RefAvatarGroupCount } from "@valar/svelte-ui/avatar";
	import { Badge as RefBadge } from "@valar/svelte-ui/badge";
	import { Button as RefButton } from "@valar/svelte-ui/button";
	import { Progress as RefProgress } from "@valar/svelte-ui/progress";
	import { Separator as RefSeparator } from "@valar/svelte-ui/separator";
	import { Skeleton as RefSkeleton } from "@valar/svelte-ui/skeleton";
	import { Spinner as RefSpinner } from "@valar/svelte-ui/spinner";
	import { demo, log, reference } from "../../../fixture";
	import {
		AVATAR_PHOTOS,
		BROKEN_FAVICON_URL,
		currentCase,
		FAVICON_FALLBACK_CHAIN,
		FAVICON_SITES,
		INITIAL_DISMISSIBLE_TAGS,
		STATUS_DOT_STATES,
		STATUS_DOT_TONES,
		type StatusDotState,
	} from "../../../groups/status/data";
	import "../../../groups/status/status.css";
	import ValarAlert, { type AlertAppearance } from "./ValarAlert.svelte";
	import ValarAvatar from "./ValarAvatar.svelte";
	import ValarBadge from "./ValarBadge.svelte";
	import ValarBanner from "./ValarBanner.svelte";
	import ValarVerifiedBadge from "./ValarVerifiedBadge.svelte";
	import ValarStatusDot from "./ValarStatusDot.svelte";
	import ValarSkeleton from "./ValarSkeleton.svelte";
	import ValarSpinner from "./ValarSpinner.svelte";
	import ValarProgress from "./ValarProgress.svelte";
	import ValarSeparator from "./ValarSeparator.svelte";
	import ValarFaviconBadge from "./ValarFaviconBadge.svelte";

	let refProgress = $state(64);
	let appearance = $state<AlertAppearance>("success");
	let alertOpen = $state(true);
	let toastKey = $state(1);
	let toastOpen = $state(true);
	let tags = $state([...INITIAL_DISMISSIBLE_TAGS]);
	let bannerOpen = $state(true);
	let bannerKey = $state(1);
	let dotState = $state<StatusDotState>("BUILDING");
	let spinnerVar = $state<"ring" | "dots" | "matrix">("matrix");
	let progressVal = $state<number | null>(64);
	let siteIndex = $state(0);
	const currentSite = $derived(FAVICON_SITES[siteIndex]);
</script>

{#if reference}
	{#if demo === "alert"}
		<div class="vs-stage">
			<RefAlert>
				<RefAlertTitle>现有 Valar Alert</RefAlertTitle>
				<RefAlertDescription>仅支持默认与 destructive 静态样式，不含定时与关闭。</RefAlertDescription>
			</RefAlert>
		</div>
	{:else if demo === "avatar"}
		<div class="vs-stage">
			<div class="vs-row-center">
				<RefAvatarGroup>
					<RefAvatar>
						<RefAvatarImage src={AVATAR_PHOTOS.lin} alt="Lin Chen" />
						<RefAvatarFallback>LC</RefAvatarFallback>
						<RefAvatarBadge />
					</RefAvatar>
					<RefAvatar>
						<RefAvatarFallback>ML</RefAvatarFallback>
					</RefAvatar>
					<RefAvatarGroupCount>+4</RefAvatarGroupCount>
				</RefAvatarGroup>
			</div>
		</div>
	{:else if demo === "badge"}
		<div class="vs-stage">
			<div class="vs-row-center">
				<RefBadge>Default</RefBadge>
				<RefBadge variant="secondary">Secondary</RefBadge>
				<RefBadge variant="outline">Outline</RefBadge>
				<RefBadge variant="label" labelColor="#22c55e">Synced</RefBadge>
			</div>
		</div>
	{:else if demo === "banner"}
		<div class="vs-stage">
			<RefAlert>
				<RefAlertTitle>尚无独立 Banner</RefAlertTitle>
				<RefAlertDescription>右栏以现有 Alert 参照，不含光晕扫描与胶囊变形。</RefAlertDescription>
			</RefAlert>
		</div>
	{:else if demo === "verified-badge"}
		<div class="vs-stage">
			<div class="vs-row-center">
				<RefBadge variant="secondary">已认证 · 现有 Badge 参照</RefBadge>
			</div>
		</div>
	{:else if demo === "status-dot"}
		<div class="vs-stage">
			<div class="vs-row-center">
				<RefBadge variant="label" labelColor="#f59e0b">Building</RefBadge>
				<RefBadge variant="label" labelColor="#10b981">Ready</RefBadge>
				<RefBadge variant="label" labelColor="#ef4444">Error</RefBadge>
			</div>
		</div>
	{:else if demo === "skeleton"}
		<div class="vs-stage">
			<div class="vs-skeleton-card">
				<RefSkeleton style="width: 40px; height: 40px; border-radius: 9999px; flex-shrink: 0;" />
				<div class="vs-col">
					<RefSkeleton style="height: 12px; width: 70%;" />
					<RefSkeleton style="height: 12px; width: 50%;" />
				</div>
			</div>
		</div>
	{:else if demo === "spinner"}
		<div class="vs-stage">
			<div class="vs-row-center">
				<RefSpinner />
				<span class="vs-label">现有单一旋转图标</span>
			</div>
		</div>
	{:else if demo === "progress"}
		<div class="vs-stage">
			<RefProgress value={refProgress} />
			<div class="vs-row-center">
				<RefButton variant="outline" size="sm" onclick={() => (refProgress = Math.max(0, refProgress - 20))}>-20%</RefButton>
				<RefButton variant="outline" size="sm" onclick={() => (refProgress = Math.min(100, refProgress + 20))}>+20%</RefButton>
			</div>
		</div>
	{:else if demo === "separator"}
		<div class="vs-stage">
			<div class="vs-col">
				<span class="vs-label">现有单线 Separator</span>
				<RefSeparator />
				<div class="vs-row-center">
					<span>概览</span>
					<RefSeparator orientation="vertical" style="height: 16px;" />
					<span>设置</span>
				</div>
			</div>
		</div>
	{:else if demo === "favicon-badge"}
		<div class="vs-stage">
			<div class="vs-row-center">
				<RefAvatar>
					<RefAvatarImage src={FAVICON_SITES[0].faviconUrl} alt="Linear" />
					<RefAvatarFallback>LI</RefAvatarFallback>
				</RefAvatar>
				<span>Linear</span>
			</div>
		</div>
	{/if}
{:else}
	{#if demo === "alert"}
		{#if currentCase === "toast"}
			<div class="vs-stage">
				<div class="vs-row">
					<button
						type="button"
						class="vs-btn"
						onclick={() => {
							toastKey += 1;
							toastOpen = true;
							log("open", "toast");
						}}
					>
						触发倒计时 Toast (4s)
					</button>
				</div>
				{#key toastKey}
					<ValarAlert
						appearance="info"
						variant="toast"
						dismissible
						timeout={4000}
						bind:open={toastOpen}
						onOpenChange={(v) => { if (!v) log("openChange", false); }}
						onDismiss={() => log("dismiss", "toast")}
						title="部署已完成"
						description="悬停或聚焦此提示会暂停 4 秒自动关闭。"
					/>
				{/key}
			</div>
		{:else if currentCase === "static"}
			<div class="vs-stage">
				<ValarAlert
					appearance="warning"
					dismissible={false}
					title="配额即将耗尽"
					description="本月构建额度已使用 92%，请尽快升级套餐。"
				>
					{#snippet action()}
						<button type="button" class="vs-btn vs-btn-sm" onclick={() => log("action", "upgrade")}>
							升级套餐
						</button>
					{/snippet}
				</ValarAlert>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row">
					{#each ["default", "success", "info", "warning", "destructive"] as const as item (item)}
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							aria-pressed={appearance === item}
							onclick={() => {
								appearance = item;
								alertOpen = true;
								log("appearance", item);
							}}
						>
							{item}
						</button>
					{/each}
				</div>
				{#if alertOpen}
					<ValarAlert
						{appearance}
						dismissible
						bind:open={alertOpen}
						onDismiss={() => log("dismiss", appearance)}
						title={`同步状态：${appearance}`}
						description="点击右侧 × 或按 Esc 关闭此提示。"
					/>
				{:else}
					<div class="vs-row">
						<button
							type="button"
							class="vs-btn"
							onclick={() => {
								alertOpen = true;
								log("reopen", appearance);
							}}
						>
							重新显示提示
						</button>
					</div>
				{/if}
			</div>
		{/if}
	{:else if demo === "avatar"}
		{#if currentCase === "fallback"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarAvatar src={AVATAR_PHOTOS.broken} name="Lin Chen" size="lg" tooltip="Lin Chen · 自动首字母" />
					<ValarAvatar name="Maya Lin" size="lg" tooltip="Maya Lin · 无图片" />
					<ValarAvatar name="Valar" size="lg" tooltip="单词首双字" />
					<ValarAvatar size="lg" tooltip="空名称回退 ?" />
				</div>
			</div>
		{:else if currentCase === "sizes"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarAvatar src={AVATAR_PHOTOS.lin} name="Lin Chen" size="sm" tooltip="小号 · 在线" badge="online" badgeLabel="在线" />
					<ValarAvatar src={AVATAR_PHOTOS.maya} name="Maya Lin" size="default" tooltip="默认 · 离开" badge="away" badgeLabel="离开" />
					<ValarAvatar src={AVATAR_PHOTOS.kai} name="Kai Wu" size="lg" tooltip="大号 · 忙碌" badge="busy" badgeLabel="忙碌" />
					<ValarAvatar name="Alex Zhou" size="lg" tooltip="大号 · 离线" badge="offline" badgeLabel="离线" />
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row-center">
					<RefAvatarGroup class="vs-avatar-group">
						<ValarAvatar src={AVATAR_PHOTOS.lin} name="Lin Chen" tooltip="Lin Chen · 在线" badge="online" badgeLabel="在线" />
						<ValarAvatar src={AVATAR_PHOTOS.maya} name="Maya Lin" tooltip="Maya Lin · 离开" badge="away" badgeLabel="离开" />
						<ValarAvatar src={AVATAR_PHOTOS.kai} name="Kai Wu" tooltip="Kai Wu · 忙碌" badge="busy" badgeLabel="忙碌" />
						<RefAvatarGroupCount>+4</RefAvatarGroupCount>
					</RefAvatarGroup>
				</div>
			</div>
		{/if}
	{:else if demo === "badge"}
		{#if currentCase === "dot"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarBadge variant="dot" color="success" size="sm">Online</ValarBadge>
					<ValarBadge variant="dot" color="warning" size="md">Building</ValarBadge>
					<ValarBadge variant="dot" color="error" size="lg">Incident</ValarBadge>
					<ValarBadge variant="dot" color="info" size="md" animate={false}>Static Dot</ValarBadge>
				</div>
			</div>
		{:else if currentCase === "dismissible"}
			<div class="vs-stage">
				<div class="vs-row-center">
					{#each tags as t (t.id)}
						<ValarBadge
							color={t.color}
							shimmer={false}
							dismissLabel={`移除 ${t.label}`}
							onDismiss={() => {
								tags = tags.filter((item) => item.id !== t.id);
								log("dismiss", t.id);
							}}
						>
							{t.label}
						</ValarBadge>
					{/each}
				</div>
				{#if tags.length < INITIAL_DISMISSIBLE_TAGS.length}
					<div class="vs-row-center">
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							onclick={() => {
								tags = [...INITIAL_DISMISSIBLE_TAGS];
								log("reset", "tags");
							}}
						>
							恢复标签
						</button>
					</div>
				{/if}
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarBadge color="info" onClick={() => log("click", "new-release")}>New Release</ValarBadge>
					<ValarBadge color="success" onClick={() => log("click", "stable")}>Stable</ValarBadge>
					<ValarBadge color="warning">Beta</ValarBadge>
					<ValarBadge variant="dot" color="purple">Synced</ValarBadge>
				</div>
			</div>
		{/if}
	{:else if demo === "banner"}
		{#if currentCase === "variants"}
			<div class="vs-stage">
				<ValarBanner
					variant="info"
					actionLabel="更新日志"
					actionHref="#release-notes"
					dismissible={false}
					onAction={() => log("action", "release-notes")}
				>
					v2.4 新版本已发布
				</ValarBanner>
				<ValarBanner variant="success" dismissible={false}>所有节点已恢复正常</ValarBanner>
				<ValarBanner variant="error" dismissible={false}>构建管道连接中断</ValarBanner>
			</div>
		{:else if currentCase === "persistent"}
			<div class="vs-stage">
				<ValarBanner
					variant="info"
					actionLabel="立即订阅"
					morphMessage="已订阅更新"
					morphDuration={0}
					dismissible={false}
					onAction={() => log("action", "subscribe")}
				>
					开启每周变更摘要推送
				</ValarBanner>
			</div>
		{:else}
			<div class="vs-stage">
				{#if bannerOpen}
					{#key bannerKey}
						<ValarBanner
							variant="default"
							actionLabel="应用更新"
							morphMessage="更新已就绪"
							morphDuration={1800}
							onAction={() => log("action", "apply")}
							onDismiss={() => {
								bannerOpen = false;
								log("dismiss", "banner");
							}}
						>
							有新的界面主题包可应用
						</ValarBanner>
					{/key}
				{:else}
					<div class="vs-row-center">
						<button
							type="button"
							class="vs-btn"
							onclick={() => {
								bannerKey += 1;
								bannerOpen = true;
								log("reopen", "banner");
							}}
						>
							重新显示横幅
						</button>
					</div>
				{/if}
			</div>
		{/if}
	{:else if demo === "verified-badge"}
		{#if currentCase === "static"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarVerifiedBadge variant="static" tone="brand" size="sm" ariaLabel="小号认证" />
					<ValarVerifiedBadge variant="static" tone="brand" size="md" ariaLabel="中号认证" />
					<ValarVerifiedBadge variant="static" tone="gold" size="lg" ariaLabel="大号认证" />
					<ValarVerifiedBadge variant="static" tone="neutral" size={34} ariaLabel="34px 认证" />
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row-center">
					<span class="vs-row">
						<strong>Valar Team</strong>
						<ValarVerifiedBadge tone="brand" ariaLabel="官方认证" />
					</span>
					<span class="vs-row">
						<strong>Enterprise</strong>
						<ValarVerifiedBadge tone="gold" ariaLabel="企业认证" />
					</span>
					<span class="vs-row">
						<strong>Archive</strong>
						<ValarVerifiedBadge tone="neutral" ariaLabel="归档认证" />
					</span>
				</div>
			</div>
		{/if}
	{:else if demo === "status-dot"}
		{#if currentCase === "tones"}
			<div class="vs-stage">
				<div class="vs-row-center">
					{#each STATUS_DOT_TONES as t (t)}
						<ValarStatusDot tone={t} showLabel size="md" />
					{/each}
				</div>
				<div class="vs-row-center">
					<ValarStatusDot tone="active" size="sm" showLabel label="Small" />
					<ValarStatusDot tone="active" size="md" showLabel label="Medium" />
					<ValarStatusDot tone="active" size="lg" showLabel label="Large" />
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarStatusDot state={dotState} showLabel size="lg" />
				</div>
				<div class="vs-row-center">
					{#each STATUS_DOT_STATES as s (s)}
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							aria-pressed={dotState === s}
							onclick={() => {
								dotState = s;
								log("state", s);
							}}
						>
							{s}
						</button>
					{/each}
				</div>
			</div>
		{/if}
	{:else if demo === "skeleton"}
		{#if currentCase === "fade"}
			<div class="vs-stage">
				<div class="vs-col">
					<ValarSkeleton variant="fade" decorative={false} label="正在加载列表" />
					<ValarSkeleton variant="fade" rounded="lg" style="height: 32px;" />
					<ValarSkeleton animate={false} rounded="full" style="height: 12px; width: 66%;" />
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-skeleton-card">
					<ValarSkeleton rounded="full" style="width: 40px; height: 40px; flex-shrink: 0;" />
					<div class="vs-col">
						<ValarSkeleton style="height: 12px; width: 68%;" />
						<ValarSkeleton style="height: 12px; width: 48%;" />
					</div>
					<ValarSkeleton rounded="lg" style="width: 72px; height: 32px; flex-shrink: 0;" />
				</div>
			</div>
		{/if}
	{:else if demo === "spinner"}
		{#if currentCase === "sizes"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarSpinner variant="ring" size="sm" />
					<ValarSpinner variant="ring" size="md" />
					<ValarSpinner variant="ring" size="lg" />
				</div>
				<div class="vs-row-center">
					<ValarSpinner variant="dots" size="sm" />
					<ValarSpinner variant="dots" size="md" />
					<ValarSpinner variant="dots" size="lg" />
				</div>
				<div class="vs-row-center">
					<ValarSpinner variant="matrix" size="sm" />
					<ValarSpinner variant="matrix" size="md" />
					<ValarSpinner variant="matrix" size="lg" />
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarSpinner variant={spinnerVar} size="lg" />
				</div>
				<div class="vs-row-center">
					{#each ["ring", "dots", "matrix"] as const as v (v)}
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							aria-pressed={spinnerVar === v}
							onclick={() => {
								spinnerVar = v;
								log("variant", v);
							}}
						>
							{v}
						</button>
					{/each}
				</div>
			</div>
		{/if}
	{:else if demo === "progress"}
		{#if currentCase === "indeterminate"}
			<div class="vs-stage">
				<ValarProgress label="同步索引" helper="正在计算依赖图" value={null} tone="brand" />
				<div class="vs-row-center">
					<ValarProgress variant="circular" value={null} size="sm" tone="brand" indeterminateLabel="…" />
				</div>
			</div>
		{:else if currentCase === "circular"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarProgress variant="circular" label="构建进度" value={progressVal} size="md" tone="brand" />
				</div>
				<div class="vs-row-center">
					{#each [-20, 20] as d (d)}
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							onclick={() => {
								const next = Math.min(100, Math.max(0, (progressVal ?? 0) + d));
								progressVal = next;
								log("value", next);
							}}
						>
							{d > 0 ? `+${d}%` : `${d}%`}
						</button>
					{/each}
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<ValarProgress label="上传构件" helper="使用平滑过渡显示当前完成度" value={progressVal} tone="success" />
				<div class="vs-row-center">
					{#each [0, 35, 64, 100] as n (n)}
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							aria-pressed={progressVal === n}
							onclick={() => {
								progressVal = n;
								log("value", n);
							}}
						>
							{n}%
						</button>
					{/each}
				</div>
			</div>
		{/if}
	{:else if demo === "separator"}
		{#if currentCase === "vertical"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<span>概览</span>
					<ValarSeparator orientation="vertical" decorative={false} variant="line" />
					<span>日志</span>
					<ValarSeparator orientation="vertical" decorative={false} variant="dashed" tone="brand" />
					<span>设置</span>
					<ValarSeparator orientation="vertical" decorative={false} variant="dotted" tone="destructive" />
					<span>权限</span>
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-col">
					<span class="vs-label">实线 · 默认</span>
					<ValarSeparator variant="line" tone="default" />
					<span class="vs-label">虚线 · 品牌</span>
					<ValarSeparator variant="dashed" tone="brand" />
					<span class="vs-label">点线 · 警示</span>
					<ValarSeparator variant="dotted" tone="destructive" />
					<ValarSeparator variant="dashed">
						{#snippet label()}或继续浏览{/snippet}
					</ValarSeparator>
				</div>
			</div>
		{/if}
	{:else if demo === "favicon-badge"}
		{#if currentCase === "fallback"}
			<div class="vs-stage">
				<div class="vs-row-center">
					<ValarFaviconBadge
						website="https://offline.invalid"
						faviconUrl={BROKEN_FAVICON_URL}
						label="加载失败"
						onFaviconError={() => log("error", "offline.invalid")}
					/>
					<ValarFaviconBadge website="" label="空闲态" />
					<ValarFaviconBadge
						website="https://vercel.com"
						candidates={FAVICON_FALLBACK_CHAIN}
						label="多源回退"
						onFaviconLoad={() => log("fallback-load", "vercel")}
					/>
					<ValarFaviconBadge website={FAVICON_SITES[0].website} faviconUrl={FAVICON_SITES[0].faviconUrl} />
				</div>
			</div>
		{:else}
			<div class="vs-stage">
				<div class="vs-row-center">
					{#key currentSite.id}
						<ValarFaviconBadge
							website={currentSite.website}
							faviconUrl={currentSite.faviconUrl}
							label={currentSite.label}
							size="lg"
							onFaviconLoad={() => log("load", currentSite.id)}
						/>
					{/key}
				</div>
				<div class="vs-row-center">
					{#each FAVICON_SITES as s, i (s.id)}
						<button
							type="button"
							class="vs-btn vs-btn-sm"
							aria-pressed={siteIndex === i}
							onclick={() => {
								siteIndex = i;
								log("site", s.id);
							}}
						>
							{s.label}
						</button>
					{/each}
				</div>
			</div>
		{/if}
	{/if}
{/if}
