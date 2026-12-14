import {
	Fragment,
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type KeyboardEvent,
	type PointerEvent,
	type ReactNode,
} from "react";
import { Button } from "@valar/react-ui/button";
import { ButtonGroup, ButtonGroupText } from "@valar/react-ui/button-group";
import { Toggle } from "@valar/react-ui/toggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/react-ui/tabs";
import {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@valar/react-ui/breadcrumb";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@valar/react-ui/dropdown-menu";
import {
	buildBreadcrumbJsonLd,
	collapseBreadcrumbs,
	firstEnabledIndex,
	getCoverDiameter,
	isReducedMotion,
	isRtl,
	lastEnabledIndex,
	nextEnabledIndex,
	type CrumbItem,
	type IconBarEntry,
	type IconName,
	type SegmentedOption,
	type TabItem,
} from "../../../groups/actions/data";
import { ActionIcon } from "./Icons";

type RippleItem = { id: number; x: number; y: number; size: number };

/* 1. ActionButton — backed by formal Valar Button */
export function ActionButton({
	children,
	variant = "default",
	size = "md",
	disabled = false,
	disableRipple = false,
	animateSize = false,
	icon,
	iconPosition = "start",
	onClick,
}: {
	children?: ReactNode;
	variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	disableRipple?: boolean;
	animateSize?: boolean;
	icon?: IconName;
	iconPosition?: "start" | "end";
	onClick?: () => void;
}) {
	const [pressed, setPressed] = useState(false);
	const [ripples, setRipples] = useState<RippleItem[]>([]);
	const [measuredWidth, setMeasuredWidth] = useState<number | undefined>(undefined);
	const innerRef = useRef<HTMLSpanElement>(null);
	const seqRef = useRef(0);
	const valarSize = size === "md" ? "default" : size;

	useLayoutEffect(() => {
		if (!animateSize || !innerRef.current) return;
		const btn = innerRef.current.closest("button");
		if (!btn) return;
		const update = () => {
			if (!innerRef.current) return;
			const cs = getComputedStyle(btn);
			const pad =
				(parseFloat(cs.paddingLeft) || 0) +
				(parseFloat(cs.paddingRight) || 0) +
				(parseFloat(cs.borderLeftWidth) || 0) +
				(parseFloat(cs.borderRightWidth) || 0);
			setMeasuredWidth(Math.ceil(innerRef.current.getBoundingClientRect().width + pad));
		};
		update();
		const ro = new ResizeObserver(update);
		ro.observe(innerRef.current);
		return () => ro.disconnect();
	}, [animateSize, children]);

	const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
		if (disabled) return;
		setPressed(true);
		if (disableRipple || variant === "link" || e.button !== 0 || isReducedMotion()) return;
		const rect = e.currentTarget.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const rSize = getCoverDiameter(rect.width, rect.height, x, y);
		const id = ++seqRef.current;
		setRipples((prev) => [...prev, { id, x, y, size: rSize }]);
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
		if (disabled || e.repeat) return;
		if (e.key === " " || e.key === "Enter") setPressed(true);
	};

	const handleKeyUp = (e: KeyboardEvent<HTMLButtonElement>) => {
		if (e.key === " " || e.key === "Enter") setPressed(false);
	};

	return (
		<Button
			variant={variant}
			size={valarSize}
			disabled={disabled}
			className="act-btn"
			data-pressed={pressed ? "true" : "false"}
			style={animateSize && measuredWidth ? { width: measuredWidth } : undefined}
			onClick={onClick}
			onPointerDown={handlePointerDown}
			onPointerUp={() => setPressed(false)}
			onPointerLeave={() => setPressed(false)}
			onPointerCancel={() => setPressed(false)}
			onBlur={() => setPressed(false)}
			onKeyDown={handleKeyDown}
			onKeyUp={handleKeyUp}
		>
			<span className="act-ripple-layer" aria-hidden="true">
				{ripples.map((r) => (
					<span
						key={r.id}
						className="act-ripple"
						style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
						onAnimationEnd={() => setRipples((prev) => prev.filter((item) => item.id !== r.id))}
					/>
				))}
			</span>
			<span ref={innerRef} className="act-btn-inner">
				{icon && iconPosition === "start" ? <ActionIcon name={icon} /> : null}
				{children}
				{icon && iconPosition === "end" ? <ActionIcon name={icon} /> : null}
			</span>
		</Button>
	);
}

/* 2. SegmentedControl (native radiogroup + sliding indicator) & ActionButtonGroup (formal Valar ButtonGroup) */
export function SegmentedControl({
	options,
	value,
	onValueChange,
	orientation = "horizontal",
	disabled = false,
	name,
	ariaLabel = "分段选择",
}: {
	options: SegmentedOption[];
	value: string;
	onValueChange: (val: string) => void;
	orientation?: "horizontal" | "vertical";
	disabled?: boolean;
	name?: string;
	ariaLabel?: string;
}) {
	const groupRef = useRef<HTMLDivElement>(null);
	const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
	const [rect, setRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

	const measure = useCallback(() => {
		const container = groupRef.current;
		const active = btnRefs.current[value];
		if (!container || !active) {
			setRect(null);
			return;
		}
		setRect({
			left: active.offsetLeft,
			top: active.offsetTop,
			width: active.offsetWidth,
			height: active.offsetHeight,
		});
	}, [value]);

	useLayoutEffect(() => {
		measure();
		const container = groupRef.current;
		if (!container) return;
		const ro = new ResizeObserver(measure);
		ro.observe(container);
		return () => ro.disconnect();
	}, [measure, orientation]);

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
		if (disabled) return;
		const rtl = isRtl(groupRef.current);
		let targetIdx = -1;
		if (e.key === "ArrowRight") {
			targetIdx = nextEnabledIndex(options, index, orientation === "horizontal" && rtl ? -1 : 1);
		} else if (e.key === "ArrowLeft") {
			targetIdx = nextEnabledIndex(options, index, orientation === "horizontal" && rtl ? 1 : -1);
		} else if (e.key === "ArrowDown") {
			targetIdx = nextEnabledIndex(options, index, 1);
		} else if (e.key === "ArrowUp") {
			targetIdx = nextEnabledIndex(options, index, -1);
		} else if (e.key === "Home") {
			targetIdx = firstEnabledIndex(options);
		} else if (e.key === "End") {
			targetIdx = lastEnabledIndex(options);
		} else {
			return;
		}
		e.preventDefault();
		if (targetIdx >= 0) {
			const nextOpt = options[targetIdx];
			onValueChange(nextOpt.value);
			btnRefs.current[nextOpt.value]?.focus();
		}
	};

	return (
		<div
			ref={groupRef}
			role="radiogroup"
			aria-label={ariaLabel}
			aria-orientation={orientation}
			aria-disabled={disabled || undefined}
			data-orientation={orientation}
			className="act-segmented"
		>
			{name && !disabled ? <input type="hidden" name={name} value={value} /> : null}
			{rect ? (
				<span
					aria-hidden="true"
					className="act-segmented-indicator"
					style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }}
				/>
			) : null}
			{options.map((opt, idx) => {
				const selected = opt.value === value;
				const optDisabled = disabled || Boolean(opt.disabled);
				return (
					<button
						key={opt.value}
						ref={(el) => {
							btnRefs.current[opt.value] = el;
						}}
						type="button"
						role="radio"
						aria-checked={selected}
						aria-disabled={optDisabled || undefined}
						disabled={optDisabled}
						tabIndex={selected && !optDisabled ? 0 : -1}
						className="act-segmented-option"
						onClick={() => {
							if (!optDisabled && !selected) onValueChange(opt.value);
						}}
						onKeyDown={(e) => handleKeyDown(e, idx)}
					>
						{opt.label}
					</button>
				);
			})}
		</div>
	);
}

export function ActionButtonGroup({
	label,
	actions,
	orientation = "horizontal",
	disabled = false,
	onAction,
}: {
	label: string;
	actions: readonly { id: string; label: string }[];
	orientation?: "horizontal" | "vertical";
	disabled?: boolean;
	onAction: (id: string) => void;
}) {
	return (
		<ButtonGroup orientation={orientation} aria-label={label}>
			<ButtonGroupText>{label}</ButtonGroupText>
			{actions.map((act) => (
				<Button
					key={act.id}
					variant="outline"
					size="sm"
					disabled={disabled}
					onClick={() => onAction(act.id)}
				>
					{act.label}
				</Button>
			))}
		</ButtonGroup>
	);
}

/* 3. FluxButton — backed by formal Valar Button */
type FluxPhase = "idle" | "loading" | "success" | "shrinking";

export function FluxButton({
	idleLabel,
	loadingLabel,
	successLabel,
	disabled = false,
	successHold = 900,
	onAction,
}: {
	idleLabel: string;
	loadingLabel: string;
	successLabel: string;
	disabled?: boolean;
	successHold?: number;
	onAction: () => void | Promise<void>;
}) {
	const [phase, setPhase] = useState<FluxPhase>("idle");
	const [widths, setWidths] = useState({ idle: 88, loading: 100, success: 100 });
	const measureRef = useRef<HTMLDivElement>(null);
	const timerRef = useRef<number | null>(null);
	const shrinkRef = useRef<number | null>(null);
	const genRef = useRef(0);
	const mountedRef = useRef(true);

	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			if (timerRef.current !== null) window.clearTimeout(timerRef.current);
			if (shrinkRef.current !== null) window.clearTimeout(shrinkRef.current);
		};
	}, []);

	useLayoutEffect(() => {
		const root = measureRef.current;
		if (!root) return;
		const measure = () => {
			const read = (sel: string) => {
				const el = root.querySelector<HTMLElement>(sel);
				return Math.max(44, Math.ceil((el?.offsetWidth ?? 60) + 28));
			};
			setWidths({
				idle: read('[data-w="idle"]'),
				loading: read('[data-w="loading"]'),
				success: read('[data-w="success"]'),
			});
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(root);
		return () => ro.disconnect();
	}, [idleLabel, loadingLabel, successLabel]);

	const beginShrink = useCallback(() => {
		if (!mountedRef.current) return;
		if (isReducedMotion()) {
			setPhase("idle");
			return;
		}
		setPhase("shrinking");
		shrinkRef.current = window.setTimeout(() => {
			shrinkRef.current = null;
			if (mountedRef.current) setPhase("idle");
		}, 280);
	}, []);

	const trigger = async () => {
		if (disabled || phase !== "idle") return;
		const gen = ++genRef.current;
		setPhase("loading");
		try {
			await onAction();
			if (!mountedRef.current || genRef.current !== gen) return;
			setPhase("success");
			timerRef.current = window.setTimeout(() => {
				timerRef.current = null;
				if (!mountedRef.current || genRef.current !== gen) return;
				beginShrink();
			}, Math.max(0, successHold));
		} catch {
			if (!mountedRef.current || genRef.current !== gen) return;
			beginShrink();
		}
	};

	const targetWidth =
		phase === "loading" ? widths.loading : phase === "success" ? widths.success : widths.idle;
	const isBusy = phase !== "idle";

	return (
		<div className="act-flux-wrap">
			<div ref={measureRef} className="act-flux-measure" aria-hidden="true">
				<span data-w="idle">{idleLabel}</span>
				<span data-w="loading">
					<ActionIcon name="loader" />
					{loadingLabel}
				</span>
				<span data-w="success">
					<ActionIcon name="check" />
					{successLabel}
				</span>
			</div>
			<Button
				variant="default"
				size="default"
				className="act-flux-btn"
				style={{ width: targetWidth }}
				disabled={disabled}
				data-phase={phase}
				data-busy={isBusy ? "true" : "false"}
				aria-busy={phase === "loading" || undefined}
				aria-disabled={disabled || isBusy || undefined}
				aria-live="polite"
				onClick={() => void trigger()}
			>
				<span className="act-flux-content">
					<span className="act-flux-layer" data-visible={phase === "idle" || phase === "shrinking" ? "true" : "false"}>
						{idleLabel}
					</span>
					<span className="act-flux-layer" data-visible={phase === "loading" ? "true" : "false"}>
						<ActionIcon name="loader" className={phase === "loading" ? "act-spin" : undefined} />
						{loadingLabel}
					</span>
					<span className="act-flux-layer" data-visible={phase === "success" ? "true" : "false"}>
						<ActionIcon name="check" />
						{successLabel}
					</span>
				</span>
			</Button>
		</div>
	);
}

/* 4. RadialButton — backed by formal Valar Button (outline) */
export function RadialButton({
	children,
	disabled = false,
	loading = false,
	onClick,
}: {
	children: ReactNode;
	disabled?: boolean;
	loading?: boolean;
	onClick?: () => void;
}) {
	const isDisabled = disabled || loading;
	const [hovered, setHovered] = useState(false);
	const [pressed, setPressed] = useState(false);
	const [origin, setOrigin] = useState({ x: 0, y: 0, size: 0 });

	const updateOrigin = (el: HTMLElement, x: number, y: number) => {
		const rect = el.getBoundingClientRect();
		setOrigin({ x, y, size: getCoverDiameter(rect.width, rect.height, x, y) });
	};

	const updateCenter = (el: HTMLElement) => {
		const rect = el.getBoundingClientRect();
		updateOrigin(el, rect.width / 2, rect.height / 2);
	};

	const showFill = !isDisabled && (hovered || pressed);

	return (
		<Button
			variant="outline"
			size="default"
			className="act-radial"
			disabled={isDisabled}
			aria-busy={loading || undefined}
			data-fill={showFill ? "true" : "false"}
			data-pressed={pressed ? "true" : "false"}
			onClick={onClick}
			onPointerEnter={(e) => {
				if (isDisabled) return;
				const r = e.currentTarget.getBoundingClientRect();
				updateOrigin(e.currentTarget, e.clientX - r.left, e.clientY - r.top);
				setHovered(true);
			}}
			onPointerLeave={() => {
				setHovered(false);
				setPressed(false);
			}}
			onPointerDown={(e) => {
				if (isDisabled || e.button !== 0) return;
				const r = e.currentTarget.getBoundingClientRect();
				updateOrigin(e.currentTarget, e.clientX - r.left, e.clientY - r.top);
				setPressed(true);
				setHovered(true);
			}}
			onPointerUp={() => setPressed(false)}
			onPointerCancel={() => setPressed(false)}
			onFocus={(e) => {
				if (isDisabled) return;
				if (e.currentTarget.matches(":focus-visible")) {
					updateCenter(e.currentTarget);
					setHovered(true);
				}
			}}
			onBlur={() => {
				setHovered(false);
				setPressed(false);
			}}
			onKeyDown={(e) => {
				if (isDisabled || e.repeat) return;
				if (e.key === " " || e.key === "Enter") {
					updateCenter(e.currentTarget);
					setPressed(true);
					setHovered(true);
				}
			}}
			onKeyUp={(e) => {
				if (e.key === " " || e.key === "Enter") {
					setPressed(false);
					if (!e.currentTarget.matches(":focus-visible")) setHovered(false);
				}
			}}
		>
			<span
				aria-hidden="true"
				className="act-radial-fill"
				style={{ left: origin.x, top: origin.y, width: origin.size, height: origin.size }}
			/>
			<span className="act-radial-label">{children}</span>
		</Button>
	);
}

/* 5. IconBar — items backed by formal Valar Toggle inside role="toolbar" */
function IconBarItemButton({
	item,
	selected,
	disabled,
	onSelect,
	onKeyDown,
}: {
	item: IconBarEntry;
	selected: boolean;
	disabled: boolean;
	onSelect: () => void;
	onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}) {
	const [preview, setPreview] = useState(false);
	const [labelWidth, setLabelWidth] = useState(0);
	const measureRef = useRef<HTMLSpanElement>(null);

	useLayoutEffect(() => {
		const el = measureRef.current;
		if (!el) return;
		const measure = () => setLabelWidth(Math.ceil(el.getBoundingClientRect().width));
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}, [item.label]);

	const expanded = !disabled && (selected || preview);

	return (
		<Toggle
			variant="outline"
			size="default"
			pressed={selected}
			disabled={disabled}
			aria-label={item.label}
			aria-expanded={expanded}
			className="act-iconbar-item"
			onPressedChange={() => onSelect()}
			onKeyDown={onKeyDown}
			onMouseEnter={() => {
				if (!disabled) setPreview(true);
			}}
			onMouseLeave={() => setPreview(false)}
			onFocus={(e) => {
				if (!disabled && e.currentTarget.matches(":focus-visible")) setPreview(true);
			}}
			onBlur={() => setPreview(false)}
		>
			<span className="act-iconbar-cell">
				<ActionIcon name={item.icon} />
			</span>
			<span className="act-iconbar-label-clip" style={{ width: expanded ? labelWidth : 0 }}>
				<span className="act-iconbar-label">{item.label}</span>
			</span>
			<span ref={measureRef} className="act-iconbar-measure" aria-hidden="true">
				{item.label}
			</span>
		</Toggle>
	);
}

export function IconBar({
	items,
	value,
	onValueChange,
	disabled = false,
}: {
	items: IconBarEntry[];
	value: string | null;
	onValueChange: (val: string | null) => void;
	disabled?: boolean;
}) {
	const rootRef = useRef<HTMLDivElement>(null);

	const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
		const rtl = isRtl(rootRef.current);
		const normalized = items.map((it) => ({ disabled: disabled || Boolean(it.disabled) }));
		let nextIdx = -1;
		if (e.key === "ArrowRight") nextIdx = nextEnabledIndex(normalized, idx, rtl ? -1 : 1);
		else if (e.key === "ArrowLeft") nextIdx = nextEnabledIndex(normalized, idx, rtl ? 1 : -1);
		else if (e.key === "Home") nextIdx = firstEnabledIndex(normalized);
		else if (e.key === "End") nextIdx = lastEnabledIndex(normalized);
		else return;
		e.preventDefault();
		if (nextIdx >= 0) {
			rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-slot="toggle"]')[nextIdx]?.focus();
		}
	};

	return (
		<div ref={rootRef} role="toolbar" aria-label="快捷图标栏" aria-orientation="horizontal" className="act-iconbar">
			{items.map((item, idx) => {
				const itemDisabled = disabled || Boolean(item.disabled);
				const selected = value === item.value;
				return (
					<IconBarItemButton
						key={item.value}
						item={item}
						selected={selected}
						disabled={itemDisabled}
						onSelect={() => {
							if (!itemDisabled) onValueChange(selected ? null : item.value);
						}}
						onKeyDown={(e) => handleKeyDown(e, idx)}
					/>
				);
			})}
		</div>
	);
}

/* 6. ThemeToggle — backed by formal Valar Toggle */
export function ThemeToggle({
	pressed,
	onPressedChange,
	size = "md",
	disabled = false,
	ariaLabel = "切换浅色与深色",
}: {
	pressed: boolean;
	onPressedChange: (next: boolean) => void;
	size?: "sm" | "md" | "lg";
	disabled?: boolean;
	ariaLabel?: string;
}) {
	return (
		<Toggle
			variant="default"
			size="default"
			className="act-theme-track"
			data-theme-size={size}
			aria-label={ariaLabel}
			pressed={pressed}
			disabled={disabled}
			onPressedChange={(next) => {
				if (!disabled) onPressedChange(next);
			}}
		>
			<span className="act-theme-knob" aria-hidden="true">
				<span className="act-theme-icon" data-shown={!pressed ? "true" : "false"}>
					<ActionIcon name="sun" />
				</span>
				<span className="act-theme-icon" data-shown={pressed ? "true" : "false"}>
					<ActionIcon name="moon" />
				</span>
			</span>
		</Toggle>
	);
}

/* 7. AnimatedTabs — backed by formal Valar Tabs + sliding indicator */
export function AnimatedTabs({
	items,
	value,
	onValueChange,
	variant = "pill",
	orientation = "horizontal",
	disabled = false,
}: {
	items: TabItem[];
	value: string;
	onValueChange: (val: string) => void;
	variant?: "pill" | "underline";
	orientation?: "horizontal" | "vertical";
	disabled?: boolean;
}) {
	const rootRef = useRef<HTMLDivElement>(null);
	const [rect, setRect] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

	const measure = useCallback(() => {
		const list = rootRef.current?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
		const active = list?.querySelector<HTMLElement>('[data-slot="tabs-trigger"][aria-selected="true"]');
		if (!list || !active) {
			setRect(null);
			return;
		}
		setRect({
			left: active.offsetLeft,
			top: active.offsetTop,
			width: active.offsetWidth,
			height: active.offsetHeight,
		});
	}, [value]);

	useLayoutEffect(() => {
		measure();
		const list = rootRef.current?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
		if (!list) return;
		const ro = new ResizeObserver(measure);
		ro.observe(list);
		return () => ro.disconnect();
	}, [measure, variant, orientation]);

	const isVert = orientation === "vertical";
	const listVariant = variant === "underline" ? "line" : "default";

	const indicatorStyle = rect
		? variant === "pill"
			? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
			: isVert
				? { right: 0, top: rect.top, width: 2, height: rect.height }
				: { left: rect.left, bottom: 0, width: rect.width, height: 2 }
		: undefined;

	return (
		<div ref={rootRef} style={{ width: "100%" }}>
			<Tabs
				value={value}
				orientation={orientation}
				disabled={disabled}
				loop
				onValueChange={onValueChange}
				className="act-tabs"
			>
				<TabsList variant={listVariant} className="act-tabs-list">
					{indicatorStyle ? (
						<span
							aria-hidden="true"
							className="act-tabs-indicator"
							data-variant={variant}
							style={indicatorStyle}
						/>
					) : null}
					{items.map((tab) => (
						<TabsTrigger
							key={tab.value}
							value={tab.value}
							disabled={disabled || Boolean(tab.disabled)}
							className="act-tabs-trigger"
						>
							<ActionIcon name={tab.icon} />
							<span>{tab.label}</span>
							{tab.badge ? <span className="act-tabs-badge">{tab.badge}</span> : null}
						</TabsTrigger>
					))}
				</TabsList>
				{items.map((tab) => (
					<TabsContent key={tab.value} value={tab.value}>
						<div key={value === tab.value ? `${tab.value}-active` : tab.value} className="act-tabs-panel">
							<p className="act-tabs-panel-title">{tab.title}</p>
							<p className="act-tabs-panel-body">{tab.body}</p>
						</div>
					</TabsContent>
				))}
			</Tabs>
		</div>
	);
}

/* 8. Breadcrumbs — backed by formal Valar Breadcrumb* + DropdownMenu* */
export function Breadcrumbs({
	items,
	maxItems,
	truncate = true,
	onNavigate,
}: {
	items: CrumbItem[];
	maxItems?: number;
	truncate?: boolean;
	onNavigate: (item: CrumbItem) => void;
}) {
	const { leading, collapsed, trailing } = useMemo(
		() => collapseBreadcrumbs(items, maxItems),
		[items, maxItems],
	);

	const jsonLd = useMemo(() => buildBreadcrumbJsonLd(items), [items]);

	if (items.length === 0) {
		return <span className="act-meta">暂无路径层级</span>;
	}

	const renderSegment = (item: CrumbItem, isCurrent: boolean) => {
		const content = (
			<>
				{item.icon ? <ActionIcon name={item.icon} /> : null}
				<span className={truncate ? "act-bc-truncate" : undefined}>{item.label}</span>
			</>
		);
		if (isCurrent || !item.href) {
			return (
				<BreadcrumbPage className="act-bc-page" title={item.label}>
					{content}
				</BreadcrumbPage>
			);
		}
		return (
			<BreadcrumbLink
				className="act-bc-link"
				href={item.href}
				title={item.label}
				onClick={(e) => {
					e.preventDefault();
					onNavigate(item);
				}}
			>
				{content}
			</BreadcrumbLink>
		);
	};

	const lastId = items[items.length - 1]?.id;

	return (
		<Breadcrumb aria-label="文件导航" className="act-bc-nav">
			{jsonLd ? <script type="application/ld+json">{jsonLd}</script> : null}
			<BreadcrumbList>
				{leading.map((item, i) => (
					<Fragment key={item.id}>
						{i > 0 ? <BreadcrumbSeparator /> : null}
						<BreadcrumbItem>{renderSegment(item, item.id === lastId)}</BreadcrumbItem>
					</Fragment>
				))}
				{collapsed.length > 0 ? (
					<>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<button
										type="button"
										className="act-bc-menu-trigger"
										aria-label="展开折叠的路径层级"
									>
										<BreadcrumbEllipsis label="展开折叠的路径层级" />
									</button>
								</DropdownMenuTrigger>
								<DropdownMenuContent side="bottom" align="start" sideOffset={4}>
									{collapsed.map((item) => (
										<DropdownMenuItem
											key={item.id}
											className="act-bc-dropdown-item"
											onSelect={() => onNavigate(item)}
										>
											{item.icon ? <ActionIcon name={item.icon} /> : null}
											<span>{item.label}</span>
										</DropdownMenuItem>
									))}
								</DropdownMenuContent>
							</DropdownMenu>
						</BreadcrumbItem>
					</>
				) : null}
				{trailing.map((item) => (
					<Fragment key={item.id}>
						<BreadcrumbSeparator />
						<BreadcrumbItem>{renderSegment(item, item.id === lastId)}</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}
