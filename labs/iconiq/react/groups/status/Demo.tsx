import { useState } from "react";
import { Alert as RefAlert, AlertTitle as RefAlertTitle, AlertDescription as RefAlertDescription } from "@valar/react-ui/alert";
import { Avatar as RefAvatar, AvatarImage as RefAvatarImage, AvatarFallback as RefAvatarFallback, AvatarBadge as RefAvatarBadge, AvatarGroup as RefAvatarGroup, AvatarGroupCount as RefAvatarGroupCount } from "@valar/react-ui/avatar";
import { Badge as RefBadge } from "@valar/react-ui/badge";
import { Button as RefButton } from "@valar/react-ui/button";
import { Progress as RefProgress } from "@valar/react-ui/progress";
import { Separator as RefSeparator } from "@valar/react-ui/separator";
import { Skeleton as RefSkeleton } from "@valar/react-ui/skeleton";
import { Spinner as RefSpinner } from "@valar/react-ui/spinner";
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
import {
	StatusToneIcon,
	ValarAlert,
	ValarAvatar,
	ValarBadge,
	ValarBanner,
	ValarFaviconBadge,
	ValarProgress,
	ValarSeparator,
	ValarSeparatorLabel,
	ValarSkeleton,
	ValarSpinner,
	ValarStatusDot,
	ValarVerifiedBadge,
	type ValarAlertAppearance,
} from "./StatusComponents";
import "../../../groups/status/status.css";

function ReferencePane() {
	const [progress, setProgress] = useState(64);
	switch (demo) {
		case "alert":
			return (
				<div className="vs-stage">
					<RefAlert>
						<RefAlertTitle>现有 Valar Alert</RefAlertTitle>
						<RefAlertDescription>仅支持默认与 destructive 静态样式，不含定时与关闭。</RefAlertDescription>
					</RefAlert>
				</div>
			);
		case "avatar":
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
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
			);
		case "badge":
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<RefBadge>Default</RefBadge>
						<RefBadge variant="secondary">Secondary</RefBadge>
						<RefBadge variant="outline">Outline</RefBadge>
						<RefBadge variant="label" labelColor="#22c55e">Synced</RefBadge>
					</div>
				</div>
			);
		case "banner":
			return (
				<div className="vs-stage">
					<RefAlert>
						<RefAlertTitle>尚无独立 Banner</RefAlertTitle>
						<RefAlertDescription>右栏以现有 Alert 参照，不含光晕扫描与胶囊变形。</RefAlertDescription>
					</RefAlert>
				</div>
			);
		case "verified-badge":
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<RefBadge variant="secondary">已认证 · 现有 Badge 参照</RefBadge>
					</div>
				</div>
			);
		case "status-dot":
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<RefBadge variant="label" labelColor="#f59e0b">Building</RefBadge>
						<RefBadge variant="label" labelColor="#10b981">Ready</RefBadge>
						<RefBadge variant="label" labelColor="#ef4444">Error</RefBadge>
					</div>
				</div>
			);
		case "skeleton":
			return (
				<div className="vs-stage">
					<div className="vs-skeleton-card">
						<RefSkeleton style={{ width: 40, height: 40, borderRadius: 9999, flexShrink: 0 }} />
						<div className="vs-col">
							<RefSkeleton style={{ height: 12, width: "70%" }} />
							<RefSkeleton style={{ height: 12, width: "50%" }} />
						</div>
					</div>
				</div>
			);
		case "spinner":
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<RefSpinner />
						<span className="vs-label">现有单一旋转图标</span>
					</div>
				</div>
			);
		case "progress":
			return (
				<div className="vs-stage">
					<RefProgress value={progress} />
					<div className="vs-row-center">
						<RefButton variant="outline" size="sm" onClick={() => setProgress((v) => Math.max(0, v - 20))}>
							-20%
						</RefButton>
						<RefButton variant="outline" size="sm" onClick={() => setProgress((v) => Math.min(100, v + 20))}>
							+20%
						</RefButton>
					</div>
				</div>
			);
		case "separator":
			return (
				<div className="vs-stage">
					<div className="vs-col">
						<span className="vs-label">现有单线 Separator</span>
						<RefSeparator />
						<div className="vs-row-center">
							<span>概览</span>
							<RefSeparator orientation="vertical" style={{ height: 16 }} />
							<span>设置</span>
						</div>
					</div>
				</div>
			);
		case "favicon-badge":
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<RefAvatar>
							<RefAvatarImage src={FAVICON_SITES[0].faviconUrl} alt="Linear" />
							<RefAvatarFallback>LI</RefAvatarFallback>
						</RefAvatar>
						<span>Linear</span>
					</div>
				</div>
			);
		default:
			return null;
	}
}

function AdaptedPane() {
	const [appearance, setAppearance] = useState<ValarAlertAppearance>("success");
	const [alertOpen, setAlertOpen] = useState(true);
	const [toastKey, setToastKey] = useState(1);
	const [toastOpen, setToastOpen] = useState(true);
	const [tags, setTags] = useState(INITIAL_DISMISSIBLE_TAGS);
	const [bannerOpen, setBannerOpen] = useState(true);
	const [bannerKey, setBannerKey] = useState(1);
	const [dotState, setDotState] = useState<StatusDotState>("BUILDING");
	const [spinnerVar, setSpinnerVar] = useState<"ring" | "dots" | "matrix">("matrix");
	const [progressVal, setProgressVal] = useState<number | null>(64);
	const [siteIndex, setSiteIndex] = useState(0);

	switch (demo) {
		case "alert":
			if (currentCase === "toast") {
				return (
					<div className="vs-stage">
						<div className="vs-row">
							<button
								type="button"
								className="vs-btn"
								onClick={() => {
									setToastKey((k) => k + 1);
									setToastOpen(true);
									log("open", "toast");
								}}
							>
								触发倒计时 Toast (4s)
							</button>
						</div>
						<ValarAlert
							key={toastKey}
							appearance="info"
							variant="toast"
							dismissible
							timeout={4000}
							open={toastOpen}
							onOpenChange={(v) => {
								setToastOpen(v);
								if (!v) log("openChange", false);
							}}
							onDismiss={() => log("dismiss", "toast")}
							icon={<StatusToneIcon tone="info" />}
							title="部署已完成"
							description="悬停或聚焦此提示会暂停 4 秒自动关闭。"
						/>
					</div>
				);
			}
			if (currentCase === "static") {
				return (
					<div className="vs-stage">
						<ValarAlert
							appearance="warning"
							dismissible={false}
							icon={<StatusToneIcon tone="warning" />}
							title="配额即将耗尽"
							description="本月构建额度已使用 92%，请尽快升级套餐。"
							action={
								<button
									type="button"
									className="vs-btn vs-btn-sm"
									onClick={() => log("action", "upgrade")}
								>
									升级套餐
								</button>
							}
						/>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row">
						{(["default", "success", "info", "warning", "destructive"] as const).map((item) => (
							<button
								key={item}
								type="button"
								className="vs-btn vs-btn-sm"
								aria-pressed={appearance === item}
								onClick={() => {
									setAppearance(item);
									setAlertOpen(true);
									log("appearance", item);
								}}
							>
								{item}
							</button>
						))}
					</div>
					{alertOpen ? (
						<ValarAlert
							appearance={appearance}
							dismissible
							open={alertOpen}
							onOpenChange={setAlertOpen}
							onDismiss={() => log("dismiss", appearance)}
							icon={<StatusToneIcon tone={appearance} />}
							title={`同步状态：${appearance}`}
							description="点击右侧 × 或按 Esc 关闭此提示。"
						/>
					) : (
						<div className="vs-row">
							<button
								type="button"
								className="vs-btn"
								onClick={() => {
									setAlertOpen(true);
									log("reopen", appearance);
								}}
							>
								重新显示提示
							</button>
						</div>
					)}
				</div>
			);

		case "avatar":
			if (currentCase === "fallback") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<ValarAvatar src={AVATAR_PHOTOS.broken} name="Lin Chen" size="lg" tooltip="Lin Chen · 自动首字母" />
							<ValarAvatar name="Maya Lin" size="lg" tooltip="Maya Lin · 无图片" />
							<ValarAvatar name="Valar" size="lg" tooltip="单词首双字" />
							<ValarAvatar size="lg" tooltip="空名称回退 ?" />
						</div>
					</div>
				);
			}
			if (currentCase === "sizes") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<ValarAvatar src={AVATAR_PHOTOS.lin} name="Lin Chen" size="sm" tooltip="小号 · 在线" badge="online" badgeLabel="在线" />
							<ValarAvatar src={AVATAR_PHOTOS.maya} name="Maya Lin" size="default" tooltip="默认 · 离开" badge="away" badgeLabel="离开" />
							<ValarAvatar src={AVATAR_PHOTOS.kai} name="Kai Wu" size="lg" tooltip="大号 · 忙碌" badge="busy" badgeLabel="忙碌" />
							<ValarAvatar name="Alex Zhou" size="lg" tooltip="大号 · 离线" badge="offline" badgeLabel="离线" />
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<RefAvatarGroup className="vs-avatar-group">
							<ValarAvatar src={AVATAR_PHOTOS.lin} name="Lin Chen" tooltip="Lin Chen · 在线" badge="online" badgeLabel="在线" />
							<ValarAvatar src={AVATAR_PHOTOS.maya} name="Maya Lin" tooltip="Maya Lin · 离开" badge="away" badgeLabel="离开" />
							<ValarAvatar src={AVATAR_PHOTOS.kai} name="Kai Wu" tooltip="Kai Wu · 忙碌" badge="busy" badgeLabel="忙碌" />
							<RefAvatarGroupCount>+4</RefAvatarGroupCount>
						</RefAvatarGroup>
					</div>
				</div>
			);

		case "badge":
			if (currentCase === "dot") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<ValarBadge variant="dot" color="success" size="sm">Online</ValarBadge>
							<ValarBadge variant="dot" color="warning" size="md">Building</ValarBadge>
							<ValarBadge variant="dot" color="error" size="lg">Incident</ValarBadge>
							<ValarBadge variant="dot" color="info" size="md" animate={false}>Static Dot</ValarBadge>
						</div>
					</div>
				);
			}
			if (currentCase === "dismissible") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							{tags.map((t) => (
								<ValarBadge
									key={t.id}
									color={t.color}
									shimmer={false}
									dismissLabel={`移除 ${t.label}`}
									onDismiss={() => {
										setTags((prev) => prev.filter((item) => item.id !== t.id));
										log("dismiss", t.id);
									}}
								>
									{t.label}
								</ValarBadge>
							))}
						</div>
						{tags.length < INITIAL_DISMISSIBLE_TAGS.length ? (
							<div className="vs-row-center">
								<button
									type="button"
									className="vs-btn vs-btn-sm"
									onClick={() => {
										setTags(INITIAL_DISMISSIBLE_TAGS);
										log("reset", "tags");
									}}
								>
									恢复标签
								</button>
							</div>
						) : null}
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<ValarBadge color="info" onClick={() => log("click", "new-release")}>
							New Release
						</ValarBadge>
						<ValarBadge color="success" onClick={() => log("click", "stable")}>
							Stable
						</ValarBadge>
						<ValarBadge color="warning">Beta</ValarBadge>
						<ValarBadge variant="dot" color="purple">Synced</ValarBadge>
					</div>
				</div>
			);

		case "banner":
			if (currentCase === "variants") {
				return (
					<div className="vs-stage">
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
				);
			}
			if (currentCase === "persistent") {
				return (
					<div className="vs-stage">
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
				);
			}
			return (
				<div className="vs-stage">
					{bannerOpen ? (
						<ValarBanner
							key={bannerKey}
							variant="default"
							actionLabel="应用更新"
							morphMessage="更新已就绪"
							morphDuration={1800}
							onAction={() => log("action", "apply")}
							onDismiss={() => {
								setBannerOpen(false);
								log("dismiss", "banner");
							}}
						>
							有新的界面主题包可应用
						</ValarBanner>
					) : (
						<div className="vs-row-center">
							<button
								type="button"
								className="vs-btn"
								onClick={() => {
									setBannerKey((k) => k + 1);
									setBannerOpen(true);
									log("reopen", "banner");
								}}
							>
								重新显示横幅
							</button>
						</div>
					)}
				</div>
			);

		case "verified-badge":
			if (currentCase === "static") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<ValarVerifiedBadge variant="static" tone="brand" size="sm" ariaLabel="小号认证" />
							<ValarVerifiedBadge variant="static" tone="brand" size="md" ariaLabel="中号认证" />
							<ValarVerifiedBadge variant="static" tone="gold" size="lg" ariaLabel="大号认证" />
							<ValarVerifiedBadge variant="static" tone="neutral" size={34} ariaLabel="34px 认证" />
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<span className="vs-row">
							<strong>Valar Team</strong>
							<ValarVerifiedBadge tone="brand" ariaLabel="官方认证" />
						</span>
						<span className="vs-row">
							<strong>Enterprise</strong>
							<ValarVerifiedBadge tone="gold" ariaLabel="企业认证" />
						</span>
						<span className="vs-row">
							<strong>Archive</strong>
							<ValarVerifiedBadge tone="neutral" ariaLabel="归档认证" />
						</span>
					</div>
				</div>
			);

		case "status-dot":
			if (currentCase === "tones") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							{STATUS_DOT_TONES.map((t) => (
								<ValarStatusDot key={t} tone={t} showLabel size="md" />
							))}
						</div>
						<div className="vs-row-center">
							<ValarStatusDot tone="active" size="sm" showLabel label="Small" />
							<ValarStatusDot tone="active" size="md" showLabel label="Medium" />
							<ValarStatusDot tone="active" size="lg" showLabel label="Large" />
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<ValarStatusDot state={dotState} showLabel size="lg" />
					</div>
					<div className="vs-row-center">
						{STATUS_DOT_STATES.map((s) => (
							<button
								key={s}
								type="button"
								className="vs-btn vs-btn-sm"
								aria-pressed={dotState === s}
								onClick={() => {
									setDotState(s);
									log("state", s);
								}}
							>
								{s}
							</button>
						))}
					</div>
				</div>
			);

		case "skeleton":
			if (currentCase === "fade") {
				return (
					<div className="vs-stage">
						<div className="vs-col">
							<ValarSkeleton variant="fade" decorative={false} label="正在加载列表" />
							<ValarSkeleton variant="fade" rounded="lg" style={{ height: 32 }} />
							<ValarSkeleton animate={false} rounded="full" style={{ height: 12, width: "66%" }} />
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-skeleton-card">
						<ValarSkeleton rounded="full" style={{ width: 40, height: 40, flexShrink: 0 }} />
						<div className="vs-col">
							<ValarSkeleton style={{ height: 12, width: "68%" }} />
							<ValarSkeleton style={{ height: 12, width: "48%" }} />
						</div>
						<ValarSkeleton rounded="lg" style={{ width: 72, height: 32, flexShrink: 0 }} />
					</div>
				</div>
			);

		case "spinner":
			if (currentCase === "sizes") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<ValarSpinner variant="ring" size="sm" />
							<ValarSpinner variant="ring" size="md" />
							<ValarSpinner variant="ring" size="lg" />
						</div>
						<div className="vs-row-center">
							<ValarSpinner variant="dots" size="sm" />
							<ValarSpinner variant="dots" size="md" />
							<ValarSpinner variant="dots" size="lg" />
						</div>
						<div className="vs-row-center">
							<ValarSpinner variant="matrix" size="sm" />
							<ValarSpinner variant="matrix" size="md" />
							<ValarSpinner variant="matrix" size="lg" />
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<ValarSpinner variant={spinnerVar} size="lg" />
					</div>
					<div className="vs-row-center">
						{(["ring", "dots", "matrix"] as const).map((v) => (
							<button
								key={v}
								type="button"
								className="vs-btn vs-btn-sm"
								aria-pressed={spinnerVar === v}
								onClick={() => {
									setSpinnerVar(v);
									log("variant", v);
								}}
							>
								{v}
							</button>
						))}
					</div>
				</div>
			);

		case "progress":
			if (currentCase === "indeterminate") {
				return (
					<div className="vs-stage">
						<ValarProgress label="同步索引" helper="正在计算依赖图" value={null} tone="brand" />
						<div className="vs-row-center">
							<ValarProgress variant="circular" value={null} size="sm" tone="brand" indeterminateLabel="…" />
						</div>
					</div>
				);
			}
			if (currentCase === "circular") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<ValarProgress variant="circular" label="构建进度" value={progressVal} size="md" tone="brand" />
						</div>
						<div className="vs-row-center">
							{[-20, 20].map((d) => (
								<button
									key={d}
									type="button"
									className="vs-btn vs-btn-sm"
									onClick={() => {
										const next = Math.min(100, Math.max(0, (progressVal ?? 0) + d));
										setProgressVal(next);
										log("value", next);
									}}
								>
									{d > 0 ? `+${d}%` : `${d}%`}
								</button>
							))}
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<ValarProgress label="上传构件" helper="使用平滑过渡显示当前完成度" value={progressVal} tone="success" />
					<div className="vs-row-center">
						{[0, 35, 64, 100].map((n) => (
							<button
								key={n}
								type="button"
								className="vs-btn vs-btn-sm"
								aria-pressed={progressVal === n}
								onClick={() => {
									setProgressVal(n);
									log("value", n);
								}}
							>
								{n}%
							</button>
						))}
					</div>
				</div>
			);

		case "separator":
			if (currentCase === "vertical") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
							<span>概览</span>
							<ValarSeparator orientation="vertical" decorative={false} variant="line" />
							<span>日志</span>
							<ValarSeparator orientation="vertical" decorative={false} variant="dashed" tone="brand" />
							<span>设置</span>
							<ValarSeparator orientation="vertical" decorative={false} variant="dotted" tone="destructive" />
							<span>权限</span>
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-col">
						<span className="vs-label">实线 · 默认</span>
						<ValarSeparator variant="line" tone="default" />
						<span className="vs-label">虚线 · 品牌</span>
						<ValarSeparator variant="dashed" tone="brand" />
						<span className="vs-label">点线 · 警示</span>
						<ValarSeparator variant="dotted" tone="destructive" />
						<ValarSeparatorLabel variant="dashed">或继续浏览</ValarSeparatorLabel>
					</div>
				</div>
			);

		case "favicon-badge": {
			const site = FAVICON_SITES[siteIndex];
			if (currentCase === "fallback") {
				return (
					<div className="vs-stage">
						<div className="vs-row-center">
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
							<ValarFaviconBadge
								website={FAVICON_SITES[0].website}
								faviconUrl={FAVICON_SITES[0].faviconUrl}
							/>
						</div>
					</div>
				);
			}
			return (
				<div className="vs-stage">
					<div className="vs-row-center">
						<ValarFaviconBadge
							key={site.id}
							website={site.website}
							faviconUrl={site.faviconUrl}
							label={site.label}
							size="lg"
							onFaviconLoad={() => log("load", site.id)}
						/>
					</div>
					<div className="vs-row-center">
						{FAVICON_SITES.map((s, i) => (
							<button
								key={s.id}
								type="button"
								className="vs-btn vs-btn-sm"
								aria-pressed={siteIndex === i}
								onClick={() => {
									setSiteIndex(i);
									log("site", s.id);
								}}
							>
								{s.label}
							</button>
						))}
					</div>
				</div>
			);
		}

		default:
			return null;
	}
}

export default function StatusReactDemo() {
	return reference ? <ReferencePane /> : <AdaptedPane />;
}
