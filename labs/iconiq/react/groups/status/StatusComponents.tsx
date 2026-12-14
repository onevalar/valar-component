import {
	type CSSProperties,
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
	useCallback,
	useEffect,
	useId,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@valar/react-ui/alert";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@valar/react-ui/avatar";
import { Badge } from "@valar/react-ui/badge";
import { Progress } from "@valar/react-ui/progress";
import { Separator } from "@valar/react-ui/separator";
import { Skeleton } from "@valar/react-ui/skeleton";
import { Spinner } from "@valar/react-ui/spinner";
import {
	buildMatrixCells,
	extractDomain,
	getAvatarInitials,
	isLikelyDefaultFavicon,
	isReducedMotion,
	normalizeProgressValue,
	resolveBounds,
	resolveFaviconCandidates,
	resolveStatusDotConfig,
	resolveVerifiedBadgePixelSize,
	resolveVerifiedBadgeStrokeWidth,
	SCALLOP_MASK_URL,
	SCALLOP_PATH,
	STATUS_DOT_SIZE_CONFIG,
	toProgressPercent,
	type StatusDotSize,
	type StatusDotState,
	type StatusDotTone,
	type VerifiedBadgeSize,
	type VerifiedBadgeTone,
	type VerifiedBadgeVariant,
} from "../../../groups/status/data";

/* ==================== Shared tiny inline icons ==================== */
function IconX({ size = 14 }: { size?: number }) {
	return (
		<svg aria-hidden="true" width={size} height={size} viewBox="0 0 14 14" fill="none">
			<path
				d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
				stroke="currentColor"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
		</svg>
	);
}

function IconCheck({ size = 14 }: { size?: number }) {
	return (
		<svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none">
			<path
				d="M3.5 8.5L6.5 11.5L12.5 5"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function IconArrowRight({ size = 12 }: { size?: number }) {
	return (
		<svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none">
			<path
				d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function IconGlobe({ size = 16 }: { size?: number }) {
	return (
		<svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
			<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
			<path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" stroke="currentColor" strokeWidth="1.6" />
		</svg>
	);
}

export function StatusToneIcon({ tone }: { tone: "default" | "info" | "success" | "warning" | "destructive" | "error" }) {
	if (tone === "success") {
		return (
			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
				<circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
				<path d="M5.2 8.2L7.2 10.2L10.8 6.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		);
	}
	if (tone === "warning") {
		return (
			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
				<path d="M8 2.2L14 13H2L8 2.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
				<path d="M8 6.2V9.2M8 11.2H8.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
			</svg>
		);
	}
	if (tone === "destructive" || tone === "error") {
		return (
			<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
				<circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
				<path d="M8 4.8V8.5M8 10.8H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
			</svg>
		);
	}
	return (
		<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
			<circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
			<path d="M8 7.2V11M8 5.2H8.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
		</svg>
	);
}

/* ==================== 1. ValarAlert ==================== */
export type ValarAlertAppearance = "default" | "success" | "info" | "warning" | "destructive";

export function ValarAlert({
	appearance = "default",
	variant = "inline",
	title,
	description,
	action,
	icon,
	dismissible = true,
	timeout = 0,
	open,
	defaultOpen = true,
	onOpenChange,
	onDismiss,
}: {
	appearance?: ValarAlertAppearance;
	variant?: "inline" | "toast";
	title?: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	icon?: ReactNode;
	dismissible?: boolean;
	timeout?: number;
	open?: boolean;
	defaultOpen?: boolean;
	onOpenChange?: (open: boolean) => void;
	onDismiss?: () => void;
}) {
	const [internalOpen, setInternalOpen] = useState(defaultOpen);
	const isControlled = open !== undefined;
	const visible = isControlled ? open : internalOpen;
	const [paused, setPaused] = useState(false);
	const remainingRef = useRef(timeout);
	const startedAtRef = useRef<number | null>(null);
	const timerRef = useRef<number | null>(null);
	const titleId = useId();
	const descId = useId();

	const clearTimer = useCallback(() => {
		if (timerRef.current !== null) {
			window.clearTimeout(timerRef.current);
			timerRef.current = null;
		}
		startedAtRef.current = null;
	}, []);

	const dismiss = useCallback(() => {
		clearTimer();
		if (!isControlled) setInternalOpen(false);
		onOpenChange?.(false);
		onDismiss?.();
	}, [clearTimer, isControlled, onDismiss, onOpenChange]);

	useEffect(() => {
		remainingRef.current = timeout;
	}, [timeout]);

	useEffect(() => {
		const onVis = () => setPaused(document.hidden);
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	}, []);

	useEffect(() => {
		if (!visible || timeout <= 0) {
			clearTimer();
			return;
		}
		if (paused) {
			if (timerRef.current !== null && startedAtRef.current !== null) {
				remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAtRef.current));
			}
			clearTimer();
			return;
		}
		if (remainingRef.current <= 0) {
			dismiss();
			return;
		}
		startedAtRef.current = Date.now();
		timerRef.current = window.setTimeout(dismiss, remainingRef.current);
		return clearTimer;
	}, [visible, timeout, paused, clearTimer, dismiss]);

	useEffect(() => {
		if (!visible || !dismissible) return;
		const onKey = (e: globalThis.KeyboardEvent) => {
			if (e.key === "Escape") {
				e.preventDefault();
				dismiss();
			}
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [visible, dismissible, dismiss]);

	if (!visible) return null;

	return (
		<Alert
			variant={appearance === "destructive" ? "destructive" : "default"}
			className={`vs-alert${variant === "toast" ? " vs-alert-toast" : ""}`}
			role={variant === "toast" ? "status" : "alert"}
			aria-live={variant === "toast" ? "polite" : undefined}
			aria-labelledby={title ? titleId : undefined}
			aria-describedby={description ? descId : undefined}
			data-tone={appearance}
			data-has-icon={icon ? "true" : "false"}
			data-dismissible={dismissible ? "true" : "false"}
			onPointerEnter={() => setPaused(true)}
			onPointerLeave={() => setPaused(false)}
			onFocusCapture={() => setPaused(true)}
			onBlurCapture={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
			}}
		>
			{icon ? <span className="vs-alert-icon">{icon}</span> : null}
			<div className="vs-alert-body">
				{title ? (
					<AlertTitle className="vs-alert-title" id={titleId}>
						{title}
					</AlertTitle>
				) : null}
				{description ? (
					<AlertDescription className="vs-alert-desc" id={descId}>
						{description}
					</AlertDescription>
				) : null}
				{action ? <div className="vs-alert-actions">{action}</div> : null}
			</div>
			{dismissible ? (
				<AlertAction className="vs-alert-action-slot">
					<button type="button" className="vs-alert-dismiss" aria-label="关闭提示" onClick={dismiss}>
						<IconX />
					</button>
				</AlertAction>
			) : null}
		</Alert>
	);
}

/* ==================== 2. ValarAvatar ==================== */
export type ValarAvatarSize = "sm" | "default" | "lg";
export type ValarAvatarBadgeVariant = "online" | "offline" | "busy" | "away";

export function ValarAvatar({
	src,
	alt,
	name,
	fallback,
	size = "default",
	tooltip,
	badge,
	badgeLabel,
}: {
	src?: string;
	alt?: string;
	name?: string;
	fallback?: string;
	size?: ValarAvatarSize;
	tooltip?: string;
	badge?: ValarAvatarBadgeVariant;
	badgeLabel?: string;
}) {
	const [tipOpen, setTipOpen] = useState(false);
	const tipId = useId();
	const initials = getAvatarInitials(fallback, name, alt);
	const hasTip = Boolean(tooltip?.trim());

	return (
		<span className="vs-avatar-wrap">
			<Avatar
				className="vs-avatar"
				size={size}
				role="group"
				tabIndex={hasTip ? 0 : undefined}
				aria-label={hasTip ? tooltip : name ?? alt}
				aria-describedby={hasTip && tipOpen ? tipId : undefined}
				onPointerEnter={() => hasTip && setTipOpen(true)}
				onPointerLeave={() => setTipOpen(false)}
				onFocus={() => hasTip && setTipOpen(true)}
				onBlur={() => setTipOpen(false)}
				onKeyDown={(e) => {
					if (e.key === "Escape") setTipOpen(false);
				}}
			>
				{src ? <AvatarImage src={src} alt={alt ?? name ?? "Avatar"} /> : null}
				<AvatarFallback aria-hidden={hasTip || undefined}>{initials}</AvatarFallback>
				{badge ? (
					<AvatarBadge
						className="vs-avatar-badge"
						data-variant={badge}
						role="img"
						aria-label={badgeLabel ?? badge}
					/>
				) : null}
			</Avatar>
			{hasTip && tipOpen ? (
				<span className="vs-avatar-tooltip" role="tooltip" id={tipId}>
					{tooltip}
				</span>
			) : null}
		</span>
	);
}

/* ==================== 3. ValarBadge ==================== */
export type ValarBadgeColor = "gray" | "success" | "warning" | "error" | "info" | "purple";

export function ValarBadge({
	children,
	variant = "default",
	color = "gray",
	size = "md",
	shimmer = true,
	animate = true,
	icon,
	onClick,
	onDismiss,
	dismissLabel,
}: {
	children: ReactNode;
	variant?: "default" | "dot";
	color?: ValarBadgeColor;
	size?: "sm" | "md" | "lg";
	shimmer?: boolean;
	animate?: boolean;
	icon?: ReactNode;
	onClick?: () => void;
	onDismiss?: () => void;
	dismissLabel?: string;
}) {
	const clickable = Boolean(onClick);
	const showDismiss = Boolean(onDismiss) && variant === "default" && !icon;
	const showShimmer = shimmer && variant === "default" && !isReducedMotion();

	const handleKeyDown = (e: KeyboardEvent<HTMLSpanElement>) => {
		if (!clickable) return;
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			onClick?.();
		}
	};

	const handleDismiss = (e: MouseEvent<HTMLButtonElement>) => {
		e.stopPropagation();
		onDismiss?.();
	};

	return (
		<Badge
			variant={variant === "dot" ? "outline" : "secondary"}
			className="vs-badge"
			data-variant={variant}
			data-color={color}
			data-size={size}
			data-clickable={clickable ? "true" : "false"}
			data-dismissible={showDismiss ? "true" : "false"}
			role={clickable ? "button" : undefined}
			tabIndex={clickable ? 0 : undefined}
			onClick={clickable ? onClick : undefined}
			onKeyDown={clickable ? handleKeyDown : undefined}
		>
			{showShimmer ? <span aria-hidden="true" className="vs-badge-shimmer" /> : null}
			{variant === "dot" ? (
				<span aria-hidden="true" className="vs-badge-dot" data-animate={animate ? "true" : "false"} />
			) : null}
			{variant === "default" && icon ? <span aria-hidden="true">{icon}</span> : null}
			<span>{children}</span>
			{showDismiss ? (
				<button
					type="button"
					className="vs-badge-x"
					aria-label={dismissLabel ?? "移除"}
					onClick={handleDismiss}
				>
					<IconX size={10} />
				</button>
			) : null}
		</Badge>
	);
}

/* ==================== 4. ValarBanner ==================== */
export type ValarBannerVariant = "default" | "info" | "success" | "error";

export function ValarBanner({
	children,
	variant = "default",
	icon,
	actionLabel,
	actionHref,
	onAction,
	morphMessage,
	morphIcon,
	morphDuration = 2400,
	dismissible = true,
	onDismiss,
	open,
	onOpenChange,
	fixed = false,
}: {
	children: ReactNode;
	variant?: ValarBannerVariant;
	icon?: ReactNode | null;
	actionLabel?: string;
	actionHref?: string;
	onAction?: () => void;
	morphMessage?: string;
	morphIcon?: ReactNode;
	morphDuration?: number;
	dismissible?: boolean;
	onDismiss?: () => void;
	open?: boolean;
	onOpenChange?: (next: boolean) => void;
	fixed?: boolean;
}) {
	const [internalOpen, setInternalOpen] = useState(true);
	const isControlled = open !== undefined;
	const visible = isControlled ? open : internalOpen;
	const [phase, setPhase] = useState<"bar" | "pill">("bar");

	const close = useCallback(() => {
		if (!isControlled) setInternalOpen(false);
		onOpenChange?.(false);
		onDismiss?.();
	}, [isControlled, onDismiss, onOpenChange]);

	useEffect(() => {
		if (visible) setPhase("bar");
	}, [visible]);

	useEffect(() => {
		if (!visible || phase !== "pill" || morphDuration <= 0) return;
		const id = window.setTimeout(close, morphDuration);
		return () => window.clearTimeout(id);
	}, [visible, phase, morphDuration, close]);

	if (!visible) return null;
	const isPill = phase === "pill";
	const leadingIcon = icon === undefined ? <StatusToneIcon tone={variant} /> : icon;

	const triggerAction = () => {
		onAction?.();
		if (morphMessage) setPhase("pill");
	};

	return (
		<div className="vs-banner-wrap" data-slot="banner" data-fixed={fixed ? "true" : "false"}>
			<div
				className="vs-banner"
				data-variant={variant}
				data-phase={phase}
				role={isPill ? "status" : undefined}
				aria-live={isPill ? "polite" : undefined}
			>
				{!isPill ? <span aria-hidden="true" className="vs-banner-sheen" /> : null}
				{isPill ? (
					<>
						{morphIcon ?? <IconCheck size={14} />}
						<span>{morphMessage}</span>
					</>
				) : (
					<>
						{leadingIcon !== null ? (
							<span aria-hidden="true" className="vs-banner-ring">
								{leadingIcon}
							</span>
						) : null}
						<span className="vs-banner-msg">{children}</span>
						{actionLabel || dismissible ? (
							<span className="vs-banner-controls">
								{actionLabel ? (
									actionHref ? (
										<a
											className="vs-banner-act"
											href={actionHref}
											onClick={(e) => {
												if (actionHref.startsWith("#")) e.preventDefault();
												triggerAction();
											}}
										>
											<span>{actionLabel}</span>
											<span aria-hidden="true" className="vs-banner-act-arrow">
												<IconArrowRight />
											</span>
										</a>
									) : (
										<button type="button" className="vs-banner-act" onClick={triggerAction}>
											{actionLabel}
										</button>
									)
								) : null}
								{dismissible ? (
									<button
										type="button"
										className="vs-banner-x"
										aria-label="关闭横幅"
										onClick={close}
									>
										<IconX />
									</button>
								) : null}
							</span>
						) : null}
					</>
				)}
			</div>
		</div>
	);
}

/* ==================== 5. ValarVerifiedBadge ==================== */
export function ValarVerifiedBadge({
	variant = "shimmer",
	size = "md",
	tone = "brand",
	decorative = false,
	ariaLabel = "已认证",
}: {
	variant?: VerifiedBadgeVariant;
	size?: VerifiedBadgeSize | number;
	tone?: VerifiedBadgeTone;
	decorative?: boolean;
	ariaLabel?: string;
}) {
	const px = resolveVerifiedBadgePixelSize(size);
	const checkSize = px * 0.5;
	const strokeWidth = resolveVerifiedBadgeStrokeWidth(px);
	const showShimmer = variant === "shimmer" && !isReducedMotion();

	return (
		<span
			className="vs-verified"
			data-tone={tone}
			style={{ width: px, height: px }}
			{...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": ariaLabel })}
		>
			<svg aria-hidden="true" width={px} height={px} viewBox="0 0 22 22">
				<path d={SCALLOP_PATH} fill="currentColor" />
			</svg>
			{showShimmer ? (
				<span
					aria-hidden="true"
					className="vs-verified-shimmer"
					style={{ maskImage: SCALLOP_MASK_URL, WebkitMaskImage: SCALLOP_MASK_URL }}
				/>
			) : null}
			<svg
				aria-hidden="true"
				width={checkSize}
				height={checkSize}
				viewBox="0 0 24 24"
				fill="none"
				stroke="white"
				strokeWidth={strokeWidth}
				strokeLinecap="round"
				strokeLinejoin="round"
				style={{ position: "absolute", inset: 0, margin: "auto" }}
			>
				<polyline points="5 12.5 10 17.5 19 7.5" />
			</svg>
		</span>
	);
}

/* ==================== 6. ValarStatusDot ==================== */
export function ValarStatusDot({
	state,
	tone,
	animate,
	size = "md",
	label,
	showLabel = false,
	inline = true,
}: {
	state?: StatusDotState;
	tone?: StatusDotTone;
	animate?: boolean;
	size?: StatusDotSize;
	label?: string;
	showLabel?: boolean;
	inline?: boolean;
}) {
	const cfg = resolveStatusDotConfig({ state, tone, animate });
	const sz = STATUS_DOT_SIZE_CONFIG[size];
	const text = label && label.length > 0 ? label : cfg.label;
	const style = { "--vs-dot-color": cfg.color } as CSSProperties;

	return (
		<span
			className="vs-status-dot"
			data-inline={inline ? "true" : "false"}
			role="status"
			aria-live="polite"
			aria-label={showLabel ? undefined : text}
			style={style}
		>
			<span aria-hidden="true" className="vs-status-dot-box" style={{ width: sz.container, height: sz.container }}>
				{cfg.animate
					? [0, 1.125].map((delay) => (
							<span
								key={delay}
								className="vs-status-dot-ripple"
								style={
									{
										width: sz.dot,
										height: sz.dot,
										animationDelay: `${delay}s`,
										"--vs-ripple-spread": sz.rippleSpread,
									} as CSSProperties
								}
							/>
						))
					: null}
				<span className="vs-status-dot-core" style={{ width: sz.dot, height: sz.dot }} />
			</span>
			{showLabel ? <span className="vs-status-dot-label">{text}</span> : null}
		</span>
	);
}

/* ==================== 7. ValarSkeleton ==================== */
export function ValarSkeleton({
	variant = "shimmer",
	rounded = "md",
	animate = true,
	decorative = true,
	label,
	style,
}: {
	variant?: "shimmer" | "fade";
	rounded?: "none" | "sm" | "md" | "lg" | "full";
	animate?: boolean;
	decorative?: boolean;
	label?: string | null;
	style?: CSSProperties;
}) {
	const a11y =
		decorative || label === null
			? { "aria-hidden": true as const }
			: {
					role: "status" as const,
					"aria-live": "polite" as const,
					"aria-label": label ?? (animate ? "加载中" : "占位符"),
				};

	return (
		<div
			className="vs-skeleton"
			data-variant={variant}
			data-rounded={rounded}
			data-animate={animate ? "true" : "false"}
			style={style}
			{...a11y}
		>
			<Skeleton className="vs-skeleton-base" />
			{animate && variant === "shimmer" ? (
				<span aria-hidden="true" className="vs-skeleton-shimmer" />
			) : null}
		</div>
	);
}

/* ==================== 8. ValarSpinner ==================== */
const MATRIX_CELLS = buildMatrixCells(5);
const SPINNER_SIZE_CLASS = { sm: "size-4", md: "size-6", lg: "size-8" } as const;

export function ValarSpinner({
	variant = "ring",
	size = "md",
	decorative = false,
	ariaLabel = "加载中",
}: {
	variant?: "ring" | "dots" | "matrix";
	size?: "sm" | "md" | "lg";
	decorative?: boolean;
	ariaLabel?: string;
}) {
	const a11y = decorative
		? { "aria-hidden": true as const }
		: { role: "status" as const, "aria-live": "polite" as const, "aria-label": ariaLabel };

	if (variant === "dots") {
		return (
			<span className="vs-spinner-dots" data-size={size} {...a11y}>
				{[0, 1, 2].map((i) => (
					<span
						key={i}
						aria-hidden="true"
						className="vs-spinner-dot"
						style={{ animationDelay: `${i * 0.15}s` }}
					/>
				))}
			</span>
		);
	}

	if (variant === "matrix") {
		return (
			<span className="vs-spinner-matrix" data-size={size} {...a11y}>
				{MATRIX_CELLS.map((cell) => (
					<span
						key={cell.index}
						aria-hidden="true"
						className="vs-spinner-cell"
						style={{ "--vs-phase": cell.phase } as CSSProperties}
					/>
				))}
			</span>
		);
	}

	return (
		<Spinner
			className={`vs-spinner-ring ${SPINNER_SIZE_CLASS[size]}`}
			data-size={size}
			role={decorative ? "presentation" : "status"}
			aria-live={decorative ? undefined : "polite"}
			aria-label={decorative ? undefined : ariaLabel}
			aria-hidden={decorative ? true : undefined}
		/>
	);
}

/* ==================== 9. ValarProgress ==================== */
const RING_R = 45;
const RING_C = 2 * Math.PI * RING_R;

export function ValarProgress({
	value = 0,
	min = 0,
	max = 100,
	variant = "default",
	tone = "default",
	size = "md",
	label,
	helper,
	showValue = true,
	indeterminateLabel = "进行中",
}: {
	value?: number | null;
	min?: number;
	max?: number;
	variant?: "default" | "circular";
	tone?: "default" | "brand" | "destructive" | "success";
	size?: "sm" | "md" | "lg";
	label?: string;
	helper?: string;
	showValue?: boolean;
	indeterminateLabel?: string;
}) {
	const labelId = useId();
	const helperId = useId();
	const bounds = resolveBounds(min, max);
	const normalized = normalizeProgressValue(value, bounds);
	const percent = normalized === null ? 0 : toProgressPercent(normalized, bounds.min, bounds.max);
	const rounded = Math.round(percent);
	const valueText = normalized === null ? indeterminateLabel : `${rounded}%`;
	const dashOffset = RING_C * (1 - percent / 100);

	return (
		<div className="vs-progress" data-variant={variant} data-tone={tone}>
			{label || helper || (showValue && variant === "default") ? (
				<div className="vs-progress-head">
					<div>
						{label ? (
							<span className="vs-progress-label" id={labelId}>
								{label}
							</span>
						) : null}
						{helper ? (
							<p className="vs-progress-helper" id={helperId}>
								{helper}
							</p>
						) : null}
					</div>
					{showValue && variant === "default" ? (
						<span className="vs-progress-val">{valueText}</span>
					) : null}
				</div>
			) : null}

			{variant === "circular" ? (
				<div
					className="vs-progress-ring-box"
					data-size={size}
					role="progressbar"
					aria-labelledby={label ? labelId : undefined}
					aria-label={label ? undefined : "进度"}
					aria-describedby={helper ? helperId : undefined}
					aria-valuemin={bounds.min}
					aria-valuemax={bounds.max}
					aria-valuenow={normalized ?? undefined}
					aria-valuetext={valueText}
				>
					<svg
						aria-hidden="true"
						className="vs-progress-ring-svg"
						data-indet={normalized === null ? "true" : "false"}
						viewBox="0 0 100 100"
						fill="none"
					>
						<circle className="vs-progress-ring-track" cx="50" cy="50" r={RING_R} strokeWidth="9" />
						<circle
							className="vs-progress-ring-arc"
							cx="50"
							cy="50"
							r={RING_R}
							strokeWidth="9"
							strokeLinecap="round"
							strokeDasharray={
								normalized === null ? `${RING_C * 0.28} ${RING_C * 0.72}` : `${RING_C}`
							}
							strokeDashoffset={normalized === null ? 0 : dashOffset}
						/>
					</svg>
					{showValue ? (
						<span className="vs-progress-ring-text">
							{normalized === null ? indeterminateLabel : `${rounded}%`}
						</span>
					) : null}
				</div>
			) : (
				<Progress
					className="vs-progress-track"
					data-size={size}
					min={bounds.min}
					max={bounds.max}
					value={normalized}
					aria-labelledby={label ? labelId : undefined}
					aria-label={label ? undefined : "进度"}
					aria-describedby={helper ? helperId : undefined}
					aria-valuetext={valueText}
				/>
			)}
		</div>
	);
}

/* ==================== 10. ValarSeparator ==================== */
export function ValarSeparator({
	orientation = "horizontal",
	variant = "line",
	tone = "default",
	spacing = "none",
	decorative = true,
}: {
	orientation?: "horizontal" | "vertical";
	variant?: "line" | "dashed" | "dotted";
	tone?: "default" | "muted" | "brand" | "destructive";
	spacing?: "none" | "sm" | "md" | "lg";
	decorative?: boolean;
}) {
	return (
		<Separator
			orientation={orientation}
			decorative={decorative}
			className="vs-sep"
			data-variant={variant}
			data-tone={tone}
			data-spacing={spacing}
		/>
	);
}

export function ValarSeparatorLabel({
	children,
	variant = "line",
	tone = "default",
}: {
	children: ReactNode;
	variant?: "line" | "dashed" | "dotted";
	tone?: "default" | "muted" | "brand" | "destructive";
}) {
	return (
		<div className="vs-sep-label">
			<ValarSeparator decorative variant={variant} tone={tone} />
			<span className="vs-sep-label-text">{children}</span>
			<ValarSeparator decorative variant={variant} tone={tone} />
		</div>
	);
}

/* ==================== 11. ValarFaviconBadge ==================== */
export function ValarFaviconBadge({
	website,
	label,
	faviconUrl,
	candidates,
	faviconSize = 64,
	resolveRemote = false,
	size = "md",
	onFaviconLoad,
	onFaviconError,
}: {
	website: string;
	label?: string;
	faviconUrl?: string;
	candidates?: readonly string[];
	faviconSize?: 16 | 32 | 64 | 128;
	resolveRemote?: boolean;
	size?: "sm" | "md" | "lg";
	onFaviconLoad?: (url: string) => void;
	onFaviconError?: () => void;
}) {
	const domain = useMemo(() => extractDomain(website), [website]);
	const candidateList = useMemo(
		() => resolveFaviconCandidates({ domain, faviconUrl, candidates, resolveRemote, faviconSize }),
		[domain, faviconUrl, candidates, resolveRemote, faviconSize],
	);
	const candidatesKey = candidateList.join("\0");
	const imgRef = useRef<HTMLImageElement>(null);
	const genRef = useRef(0);
	const callbacksRef = useRef({ onFaviconLoad, onFaviconError });
	callbacksRef.current = { onFaviconLoad, onFaviconError };

	const initialStatus: "idle" | "loading" | "error" =
		candidateList.length > 0 ? "loading" : website.trim() ? "error" : "idle";

	const [state, setState] = useState<{
		key: string;
		index: number;
		status: "idle" | "loading" | "success" | "error";
		displayUrl: string | null;
	}>({
		key: candidatesKey,
		index: 0,
		status: initialStatus,
		displayUrl: null,
	});

	const current =
		state.key === candidatesKey
			? state
			: { key: candidatesKey, index: 0, status: initialStatus, displayUrl: null };

	useEffect(() => {
		genRef.current += 1;
		setState({ key: candidatesKey, index: 0, status: initialStatus, displayUrl: null });
		return () => {
			genRef.current += 1;
		};
	}, [candidatesKey, initialStatus]);

	const probeUrl = candidateList[current.index] ?? null;
	const status = current.status;
	const isLoading = status === "loading" && Boolean(probeUrl);
	const isSuccess = status === "success" && Boolean(current.displayUrl);
	const imageSrc = isSuccess ? current.displayUrl : probeUrl;

	const handleFailure = useCallback(
		(gen: number) => {
			if (gen !== genRef.current) return;
			setState((prev) => {
				const base = prev.key === candidatesKey ? prev : { key: candidatesKey, index: 0, status: initialStatus, displayUrl: null };
				if (base.status !== "loading") return base;
				const nextIndex = base.index + 1;
				if (nextIndex < candidateList.length) {
					return { ...base, index: nextIndex };
				}
				callbacksRef.current.onFaviconError?.();
				return { ...base, status: "error", displayUrl: null };
			});
		},
		[candidateList.length, candidatesKey, initialStatus],
	);

	const handleSuccess = useCallback(
		(img: HTMLImageElement, url: string, gen: number) => {
			if (gen !== genRef.current) return;
			if (!faviconUrl?.trim() && isLikelyDefaultFavicon(url, img)) {
				handleFailure(gen);
				return;
			}
			setState((prev) => {
				const base = prev.key === candidatesKey ? prev : { key: candidatesKey, index: 0, status: initialStatus, displayUrl: null };
				if (base.status !== "loading") return base;
				callbacksRef.current.onFaviconLoad?.(url);
				return { ...base, status: "success", displayUrl: url };
			});
		},
		[candidatesKey, faviconUrl, handleFailure, initialStatus],
	);

	useLayoutEffect(() => {
		if (!isLoading || !probeUrl) return;
		const img = imgRef.current;
		if (!img || !img.complete) return;
		const gen = genRef.current;
		if (img.naturalWidth > 0) {
			handleSuccess(img, probeUrl, gen);
		} else {
			handleFailure(gen);
		}
	}, [isLoading, probeUrl, handleSuccess, handleFailure]);

	const iconPx = size === "sm" ? 14 : size === "lg" ? 18 : 16;
	const accessibleLabel = label ?? domain ?? website;

	return (
		<span className="vs-favicon" data-size={size} aria-busy={isLoading || undefined}>
			<span className="vs-favicon-ring" aria-hidden="true" data-favicon-status={status}>
				{(isLoading || isSuccess) && imageSrc ? (
					<>
						<img
							ref={imgRef}
							key={`${candidatesKey}:${current.index}`}
							className="vs-favicon-img"
							src={imageSrc}
							alt=""
							width={iconPx}
							height={iconPx}
							referrerPolicy="no-referrer"
							style={{ opacity: isSuccess ? 1 : 0 }}
							onLoad={(e) => {
								if (isLoading) handleSuccess(e.currentTarget, imageSrc, genRef.current);
							}}
							onError={() => {
								if (isLoading) handleFailure(genRef.current);
							}}
						/>
						{isLoading ? <span aria-hidden="true" className="vs-favicon-loading" /> : null}
					</>
				) : (
					<IconGlobe size={iconPx} />
				)}
			</span>
			{label ? (
				<span className="vs-favicon-label">{label}</span>
			) : (
				<span className="vs-sr-only">{accessibleLabel}</span>
			)}
		</span>
	);
}
