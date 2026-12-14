import { useState } from "react";
import { CheckCircle2, Info, AlertTriangle, OctagonAlert, Sparkles } from "lucide-react";
import { Alert, AlertTitle, AlertDescription, AlertAction, type AlertAppearance } from "../../registry/alert";
import {
	Avatar,
	AvatarBadge,
	AvatarFallback,
	AvatarGroup,
	AvatarGroupCount,
	AvatarImage,
} from "../../registry/avatar";
import { Badge } from "../../registry/badge";
import { Banner } from "../../registry/banner";
import { VerifiedBadge } from "../../registry/verified-badge";
import { StatusDot } from "../../registry/status-dot";
import { Skeleton, SkeletonAvatar, SkeletonButton, SkeletonText } from "../../registry/skeleton";
import { Spinner, type SpinnerVariant } from "../../registry/spinner";
import { Progress } from "../../registry/b-progress";
import { Separator, SeparatorLabel } from "../../registry/b-separator";
import { FaviconBadge } from "../../registry/favicon-badge";
import { demo, log } from "../../../fixture";
import {
	AVATAR_PHOTOS,
	BROKEN_FAVICON_URL,
	currentCase,
	FAVICON_SITES,
	INITIAL_DISMISSIBLE_TAGS,
	STATUS_DOT_STATES,
	STATUS_DOT_TONES,
	type StatusDotState,
} from "../../../groups/status/data";
import "../../../groups/status/status.css";

const APPEARANCE_ICONS: Record<AlertAppearance, typeof Info> = {
	default: Info,
	info: Info,
	success: CheckCircle2,
	warning: AlertTriangle,
	destructive: OctagonAlert,
};

function AlertDemo() {
	const [appearance, setAppearance] = useState<AlertAppearance>("success");
	const [open, setOpen] = useState(true);
	const [toastKey, setToastKey] = useState(1);
	const [toastOpen, setToastOpen] = useState(true);
	const Icon = APPEARANCE_ICONS[appearance];

	if (currentCase === "toast") {
		return (
			<div className="vs-stage">
				<div className="vs-row">
					<button
						className="vs-btn"
						type="button"
						onClick={() => {
							setToastKey((k) => k + 1);
							setToastOpen(true);
							log("open", "toast");
						}}
					>
						触发倒计时 Toast (4s)
					</button>
				</div>
				<Alert
					key={toastKey}
					appearance="info"
					variant="inline"
					dismissible
					timeout={4000}
					open={toastOpen}
					onOpenChange={(v) => {
						setToastOpen(v);
						if (!v) log("openChange", false);
					}}
					onDismiss={() => log("dismiss", "toast")}
					icon={<Info />}
					title="部署已完成"
					message="悬停或聚焦此提示会暂停 4 秒自动关闭。"
				/>
			</div>
		);
	}

	if (currentCase === "static") {
		return (
			<div className="vs-stage">
				<Alert appearance="warning" dismissible={false} timeout={0}>
					<AlertTriangle />
					<AlertTitle>配额即将耗尽</AlertTitle>
					<AlertDescription>本月构建额度已使用 92%，请尽快升级套餐。</AlertDescription>
					<AlertAction>
						<button
							className="vs-btn vs-btn-sm"
							type="button"
							onClick={() => log("action", "upgrade")}
						>
							升级套餐
						</button>
					</AlertAction>
				</Alert>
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
							setOpen(true);
							log("appearance", item);
						}}
					>
						{item}
					</button>
				))}
			</div>
			{open ? (
				<Alert
					appearance={appearance}
					dismissible
					timeout={0}
					open={open}
					onOpenChange={setOpen}
					onDismiss={() => log("dismiss", appearance)}
				>
					<Icon />
					<AlertTitle>同步状态：{appearance}</AlertTitle>
					<AlertDescription>点击右侧 × 或按 Esc 关闭此提示。</AlertDescription>
				</Alert>
			) : (
				<div className="vs-row">
					<button
						type="button"
						className="vs-btn"
						onClick={() => {
							setOpen(true);
							log("reopen", appearance);
						}}
					>
						重新显示提示
					</button>
				</div>
			)}
		</div>
	);
}

function AvatarDemo() {
	if (currentCase === "fallback") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<Avatar name="Lin Chen" size="lg" tooltip="Lin Chen · 自动首字母">
						<AvatarImage src={AVATAR_PHOTOS.broken} alt="Lin Chen" />
						<AvatarFallback />
					</Avatar>
					<Avatar name="Maya Lin" size="lg" tooltip="Maya Lin · 无图片">
						<AvatarFallback />
					</Avatar>
					<Avatar name="Valar" size="lg" tooltip="单词首双字">
						<AvatarFallback />
					</Avatar>
					<Avatar size="lg" tooltip="空名称回退 ?">
						<AvatarFallback />
					</Avatar>
				</div>
			</div>
		);
	}

	if (currentCase === "sizes") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<Avatar name="Lin Chen" size="sm" tooltip="小号 · 在线">
						<AvatarImage src={AVATAR_PHOTOS.lin} alt="Lin Chen" />
						<AvatarFallback />
						<AvatarBadge variant="online" tooltip="在线" />
					</Avatar>
					<Avatar name="Maya Lin" size="default" tooltip="默认 · 离开">
						<AvatarImage src={AVATAR_PHOTOS.maya} alt="Maya Lin" />
						<AvatarFallback />
						<AvatarBadge variant="away" tooltip="离开" />
					</Avatar>
					<Avatar name="Kai Wu" size="lg" tooltip="大号 · 忙碌">
						<AvatarImage src={AVATAR_PHOTOS.kai} alt="Kai Wu" />
						<AvatarFallback />
						<AvatarBadge variant="busy" tooltip="忙碌" />
					</Avatar>
					<Avatar name="Alex Zhou" size="lg" tooltip="大号 · 离线">
						<AvatarFallback />
						<AvatarBadge variant="offline" tooltip="离线" />
					</Avatar>
				</div>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			<div className="vs-row-center">
				<AvatarGroup>
					<Avatar name="Lin Chen" tooltip="Lin Chen · 在线" tooltipSide="top">
						<AvatarImage src={AVATAR_PHOTOS.lin} alt="Lin Chen" />
						<AvatarFallback />
						<AvatarBadge variant="online" />
					</Avatar>
					<Avatar name="Maya Lin" tooltip="Maya Lin · 离开" tooltipSide="top">
						<AvatarImage src={AVATAR_PHOTOS.maya} alt="Maya Lin" />
						<AvatarFallback />
						<AvatarBadge variant="away" />
					</Avatar>
					<Avatar name="Kai Wu" tooltip="Kai Wu · 忙碌" tooltipSide="top">
						<AvatarImage src={AVATAR_PHOTOS.kai} alt="Kai Wu" />
						<AvatarFallback />
						<AvatarBadge variant="busy" />
					</Avatar>
					<AvatarGroupCount>+4</AvatarGroupCount>
				</AvatarGroup>
			</div>
		</div>
	);
}

function BadgeDemo() {
	const [tags, setTags] = useState(INITIAL_DISMISSIBLE_TAGS);

	if (currentCase === "dot") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<Badge variant="dot" color="success" size="sm">
						Online
					</Badge>
					<Badge variant="dot" color="warning" size="md">
						Building
					</Badge>
					<Badge variant="dot" color="error" size="lg">
						Incident
					</Badge>
					<Badge variant="dot" color="info" size="md" animate={false}>
						Static Dot
					</Badge>
				</div>
			</div>
		);
	}

	if (currentCase === "dismissible") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					{tags.map((t) => (
						<Badge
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
						</Badge>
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
				<Badge color="info" icon={<Sparkles />} onClick={() => log("click", "new-release")}>
					New Release
				</Badge>
				<Badge color="success" onClick={() => log("click", "stable")}>
					Stable
				</Badge>
				<Badge color="warning">Beta</Badge>
				<Badge variant="dot" color="purple">
					Synced
				</Badge>
			</div>
		</div>
	);
}

function BannerDemo() {
	const [open, setOpen] = useState(true);
	const [runKey, setRunKey] = useState(1);

	if (currentCase === "variants") {
		return (
			<div className="vs-stage">
				<Banner variant="info" dismissible={false}>
					v2.4 新版本已发布
				</Banner>
				<Banner variant="success" dismissible={false}>
					所有节点已恢复正常
				</Banner>
				<Banner variant="error" dismissible={false}>
					构建管道连接中断
				</Banner>
			</div>
		);
	}

	if (currentCase === "persistent") {
		return (
			<div className="vs-stage">
				<Banner
					variant="info"
					actionLabel="立即订阅"
					morphMessage="已订阅更新"
					morphDuration={0}
					dismissible={false}
					onAction={() => log("action", "subscribe")}
				>
					开启每周变更摘要推送
				</Banner>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			{open ? (
				<Banner
					key={runKey}
					variant="default"
					actionLabel="应用更新"
					morphMessage="更新已就绪"
					morphDuration={1800}
					onAction={() => log("action", "apply")}
					onDismiss={() => {
						setOpen(false);
						log("dismiss", "banner");
					}}
				>
					有新的界面主题包可应用
				</Banner>
			) : (
				<div className="vs-row-center">
					<button
						type="button"
						className="vs-btn"
						onClick={() => {
							setRunKey((k) => k + 1);
							setOpen(true);
							log("reopen", "banner");
						}}
					>
						重新显示横幅
					</button>
				</div>
			)}
		</div>
	);
}

function VerifiedBadgeDemo() {
	if (currentCase === "static") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<VerifiedBadge variant="static" tone="brand" size="sm" aria-label="小号认证" />
					<VerifiedBadge variant="static" tone="brand" size="md" aria-label="中号认证" />
					<VerifiedBadge variant="static" tone="gold" size="lg" aria-label="大号认证" />
					<VerifiedBadge variant="static" tone="neutral" size={34} aria-label="34px 认证" />
				</div>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			<div className="vs-row-center">
				<span className="vs-row">
					<strong>Valar Team</strong>
					<VerifiedBadge tone="brand" aria-label="官方认证" />
				</span>
				<span className="vs-row">
					<strong>Enterprise</strong>
					<VerifiedBadge tone="gold" aria-label="企业认证" />
				</span>
				<span className="vs-row">
					<strong>Archive</strong>
					<VerifiedBadge tone="neutral" aria-label="归档认证" />
				</span>
			</div>
		</div>
	);
}

function StatusDotDemo() {
	const [state, setState] = useState<StatusDotState>("BUILDING");

	if (currentCase === "tones") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					{STATUS_DOT_TONES.map((tone) => (
						<StatusDot key={tone} tone={tone} showLabel size="md" />
					))}
				</div>
				<div className="vs-row-center">
					<StatusDot tone="active" size="sm" showLabel label="Small" />
					<StatusDot tone="active" size="md" showLabel label="Medium" />
					<StatusDot tone="active" size="lg" showLabel label="Large" />
				</div>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			<div className="vs-row-center">
				<StatusDot state={state} showLabel size="lg" />
			</div>
			<div className="vs-row-center">
				{STATUS_DOT_STATES.map((s) => (
					<button
						key={s}
						type="button"
						className="vs-btn vs-btn-sm"
						aria-pressed={state === s}
						onClick={() => {
							setState(s);
							log("state", s);
						}}
					>
						{s}
					</button>
				))}
			</div>
		</div>
	);
}

function SkeletonDemo() {
	if (currentCase === "fade") {
		return (
			<div className="vs-stage">
				<div className="vs-col">
					<Skeleton variant="fade" decorative={false} label="正在加载列表" />
					<Skeleton variant="fade" rounded="lg" className="h-8" />
					<Skeleton animate={false} rounded="full" className="h-3 w-2/3" />
				</div>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			<div className="vs-skeleton-card">
				<SkeletonAvatar />
				<div className="vs-col">
					<SkeletonText className="w-2/3" />
					<SkeletonText className="w-1/2" />
				</div>
				<SkeletonButton />
			</div>
		</div>
	);
}

function SpinnerDemo() {
	const [variant, setVariant] = useState<SpinnerVariant>("matrix");

	if (currentCase === "sizes") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<Spinner variant="ring" size="sm" />
					<Spinner variant="ring" size="md" />
					<Spinner variant="ring" size="lg" />
				</div>
				<div className="vs-row-center">
					<Spinner variant="dots" size="sm" />
					<Spinner variant="dots" size="md" />
					<Spinner variant="dots" size="lg" />
				</div>
				<div className="vs-row-center">
					<Spinner variant="matrix" size="sm" />
					<Spinner variant="matrix" size="md" />
					<Spinner variant="matrix" size="lg" />
				</div>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			<div className="vs-row-center">
				<Spinner variant={variant} size="lg" />
			</div>
			<div className="vs-row-center">
				{(["ring", "dots", "matrix"] as const).map((v) => (
					<button
						key={v}
						type="button"
						className="vs-btn vs-btn-sm"
						aria-pressed={variant === v}
						onClick={() => {
							setVariant(v);
							log("variant", v);
						}}
					>
						{v}
					</button>
				))}
			</div>
		</div>
	);
}

function ProgressDemo() {
	const [value, setValue] = useState<number | null>(64);

	if (currentCase === "indeterminate") {
		return (
			<div className="vs-stage">
				<Progress label="同步索引" helper="正在计算依赖图" value={null} tone="brand" />
				<div className="vs-row-center">
					<Progress variant="circular" value={null} size="sm" tone="brand" indeterminateLabel="…" />
				</div>
			</div>
		);
	}

	if (currentCase === "circular") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<Progress
						variant="circular"
						label="构建进度"
						value={value}
						size="md"
						tone="brand"
					/>
				</div>
				<div className="vs-row-center">
					{[-20, 20].map((d) => (
						<button
							key={d}
							type="button"
							className="vs-btn vs-btn-sm"
							onClick={() => {
								const next = Math.min(100, Math.max(0, (value ?? 0) + d));
								setValue(next);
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
			<Progress
				label="上传构件"
				helper="使用平滑弹簧过渡显示当前完成度"
				value={value}
				tone="success"
			/>
			<div className="vs-row-center">
				{[0, 35, 64, 100].map((n) => (
					<button
						key={n}
						type="button"
						className="vs-btn vs-btn-sm"
						aria-pressed={value === n}
						onClick={() => {
							setValue(n);
							log("value", n);
						}}
					>
						{n}%
					</button>
				))}
			</div>
		</div>
	);
}

function SeparatorDemo() {
	if (currentCase === "vertical") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<span>概览</span>
					<Separator orientation="vertical" decorative={false} variant="line" />
					<span>日志</span>
					<Separator orientation="vertical" decorative={false} variant="dashed" tone="brand" />
					<span>设置</span>
					<Separator orientation="vertical" decorative={false} variant="dotted" tone="destructive" />
					<span>权限</span>
				</div>
			</div>
		);
	}

	return (
		<div className="vs-stage">
			<div className="vs-col">
				<span className="vs-label">实线 · 默认</span>
				<Separator variant="line" tone="default" />
				<span className="vs-label">虚线 · 品牌</span>
				<Separator variant="dashed" tone="brand" />
				<span className="vs-label">点线 · 警示</span>
				<Separator variant="dotted" tone="destructive" />
				<SeparatorLabel variant="dashed">或继续浏览</SeparatorLabel>
			</div>
		</div>
	);
}

function FaviconBadgeDemo() {
	const [siteIndex, setSiteIndex] = useState(0);
	const site = FAVICON_SITES[siteIndex];

	if (currentCase === "fallback") {
		return (
			<div className="vs-stage">
				<div className="vs-row-center">
					<FaviconBadge
						website="https://offline.invalid"
						faviconUrl={BROKEN_FAVICON_URL}
						label="加载失败"
						onFaviconError={() => log("error", "offline.invalid")}
					/>
					<FaviconBadge website="" label="空闲态" />
					<FaviconBadge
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
				<FaviconBadge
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

export default function StatusOriginalDemo() {
	switch (demo) {
		case "alert":
			return <AlertDemo />;
		case "avatar":
			return <AvatarDemo />;
		case "badge":
			return <BadgeDemo />;
		case "banner":
			return <BannerDemo />;
		case "verified-badge":
			return <VerifiedBadgeDemo />;
		case "status-dot":
			return <StatusDotDemo />;
		case "skeleton":
			return <SkeletonDemo />;
		case "spinner":
			return <SpinnerDemo />;
		case "progress":
			return <ProgressDemo />;
		case "separator":
			return <SeparatorDemo />;
		case "favicon-badge":
			return <FaviconBadgeDemo />;
		default:
			return <AlertDemo />;
	}
}
