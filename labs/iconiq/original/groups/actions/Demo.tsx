import { useState } from "react";
import {
	Bell,
	Check,
	FileText,
	Folder,
	Home,
	Layers,
	Search,
	Settings,
	Sparkles,
} from "lucide-react";
import { demo, disabled, empty, log } from "../../../fixture";
import {
	buttonGroupActions,
	caseName,
	defaultBreadcrumbTrail,
	iconBarItems,
	segmentedOptions,
	tabItems,
	wait,
	type IconName,
} from "../../../groups/actions/data";
import { Button as IconiqButton } from "../../registry/button";
import {
	Button as GroupButton,
	ButtonGroup,
	ButtonGroupText,
	SegmentedControl,
} from "../../registry/button-group";
import { FluxButton } from "../../registry/flux-button";
import { RadialButton } from "../../registry/radial-button";
import { IconBar, IconBarItem } from "../../registry/icon-bar";
import { ThemeToggle } from "../../registry/theme-toggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../registry/tabs";
import { Breadcrumbs } from "../../registry/breadcrumbs";

const lucideMap = {
	home: Home,
	search: Search,
	bell: Bell,
	settings: Settings,
	check: Check,
	spark: Sparkles,
	folder: Folder,
	file: FileText,
	layers: Layers,
} as const;

function renderIcon(name?: IconName) {
	if (!name || !(name in lucideMap)) return null;
	const Icon = lucideMap[name as keyof typeof lucideMap];
	return <Icon className="size-4" />;
}

function OriginalButtonDemo() {
	const [saved, setSaved] = useState(false);

	if (caseName === "variants") {
		const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
		return (
			<div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
				{variants.map((v) => (
					<IconiqButton key={v} variant={v} size="sm" onClick={() => log("click", v)}>
						{v}
					</IconiqButton>
				))}
			</div>
		);
	}

	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
			<div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
				<IconiqButton
					disabled={disabled}
					icon={<Sparkles className="size-4" />}
					onClick={() => log("click", "primary")}
				>
					新建任务
				</IconiqButton>
				<IconiqButton
					variant="outline"
					disabled={disabled}
					animateSize
					onClick={() => {
						setSaved((prev) => {
							const next = !prev;
							log("toggle", next ? "已保存草稿" : "保存");
							return next;
						});
					}}
				>
					{saved ? "已保存草稿" : "保存"}
				</IconiqButton>
			</div>
			<div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
				<IconiqButton
					variant="secondary"
					size="sm"
					disabled={disabled}
					onClick={() => log("click", "secondary")}
				>
					次操作
				</IconiqButton>
				<IconiqButton
					variant="link"
					size="sm"
					disabled={disabled}
					onClick={() => log("click", "link")}
				>
					查看文档
				</IconiqButton>
			</div>
		</div>
	);
}

function OriginalButtonGroupDemo() {
	const orientation = caseName === "vertical" ? "vertical" : "horizontal";
	const [period, setPeriod] = useState("week");

	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
			<SegmentedControl
				ariaLabel="统计周期"
				name="period"
				orientation={orientation}
				disabled={disabled}
				options={segmentedOptions}
				value={period}
				onChange={(next) => {
					setPeriod(next);
					log("change", next);
				}}
			/>
			<ButtonGroup orientation={orientation} aria-label="快捷操作">
				<ButtonGroupText>操作</ButtonGroupText>
				{buttonGroupActions.map((act) => (
					<GroupButton
						key={act.id}
						disabled={disabled}
						onClick={() => log("click", act.id)}
					>
						{act.label}
					</GroupButton>
				))}
			</ButtonGroup>
		</div>
	);
}

function OriginalFluxButtonDemo() {
	const shouldFail = caseName === "error";
	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
			<FluxButton
				disabled={disabled}
				idleLabel={shouldFail ? "同步配置" : "部署发布"}
				loadingLabel="处理中…"
				successLabel="发布完成"
				successIcon={<Check className="size-4" />}
				successHold={900}
				onAction={async () => {
					log("start", shouldFail ? "error" : "ok");
					await wait(450);
					if (shouldFail) {
						log("error", "模拟失败");
						throw new Error("simulated failure");
					}
					log("complete", "success");
				}}
			/>
			<span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
				{shouldFail ? "点击后模拟失败并自动回退" : "空闲 → 加载 → 成功 → 回缩"}
			</span>
		</div>
	);
}

function OriginalRadialButtonDemo() {
	const isLoading = caseName === "loading";
	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
			<RadialButton
				disabled={disabled}
				loading={isLoading}
				onClick={() => log("click", "radial")}
			>
				{isLoading ? "加载中…" : "立即体验"}
			</RadialButton>
			<span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
				{isLoading ? "aria-busy=true 且锁定交互" : "悬停或聚焦触发径向填充"}
			</span>
		</div>
	);
}

function OriginalIconBarDemo() {
	const [selected, setSelected] = useState<string | null>(
		caseName === "selected" ? "search" : null,
	);
	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
			<IconBar
				value={selected}
				onValueChange={(next) => {
					setSelected(next);
					log("change", next ?? "none");
				}}
			>
				{iconBarItems.map((item) => (
					<IconBarItem
						key={item.value}
						value={item.value}
						label={item.label}
						icon={lucideMap[item.icon as keyof typeof lucideMap]}
						disabled={disabled || item.disabled}
					/>
				))}
			</IconBar>
			<span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
				当前选中：{selected ?? "无"}
			</span>
		</div>
	);
}

function OriginalThemeToggleDemo() {
	const [isDark, setIsDark] = useState(() =>
		document.documentElement.classList.contains("dark"),
	);

	if (caseName === "sizes") {
		return (
			<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
				{(["sm", "md", "lg"] as const).map((sz) => (
					<ThemeToggle
						key={sz}
						size={sz}
						aria-label={`切换主题 ${sz}`}
						pressed={isDark}
						persist={false}
						applyToDocument={false}
						enableSystem={false}
						onPressedChange={(next) => {
							setIsDark(next);
							log("change", `${sz}:${next ? "dark" : "light"}`);
						}}
					/>
				))}
			</div>
		);
	}

	return (
		<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
			<ThemeToggle
				aria-label="切换浅色与深色"
				disabled={disabled}
				pressed={isDark}
				persist={false}
				applyToDocument={false}
				enableSystem={false}
				onPressedChange={(next) => {
					setIsDark(next);
					log("change", next ? "dark" : "light");
				}}
			/>
			<span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>
				当前主题状态：{isDark ? "深色" : "浅色"}
			</span>
		</div>
	);
}

function OriginalTabsDemo() {
	const variant = caseName === "underline" ? "underline" : "pill";
	const orientation = caseName === "vertical" ? "vertical" : "horizontal";
	const [active, setActive] = useState("overview");

	return (
		<div style={{ width: "100%" }}>
			<Tabs
				variant={variant}
				orientation={orientation}
				animateContent
				value={active}
				onValueChange={(next) => {
					setActive(next);
					log("change", next);
				}}
			>
				<TabsList>
					{tabItems.map((tab) => (
						<TabsTrigger
							key={tab.value}
							value={tab.value}
							icon={renderIcon(tab.icon)}
							badge={tab.badge}
							disabled={disabled || tab.disabled}
						>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
				{tabItems.map((tab) => (
					<TabsContent key={tab.value} value={tab.value}>
						<div
							style={{
								padding: 12,
								borderRadius: "var(--radius)",
								border: "1px solid var(--border)",
								background: "var(--background)",
							}}
						>
							<div style={{ fontWeight: 600, marginBottom: 4 }}>{tab.title}</div>
							<div style={{ fontSize: 12, color: "var(--muted-foreground)" }}>{tab.body}</div>
						</div>
					</TabsContent>
				))}
			</Tabs>
		</div>
	);
}

function OriginalBreadcrumbsDemo() {
	const [trail, setTrail] = useState(() => (empty ? [] : defaultBreadcrumbTrail));
	const maxItems = caseName === "expanded" ? undefined : 3;

	const navigateTo = (href: string) => {
		const idx = trail.findIndex((item) => item.href === href);
		if (idx >= 0) {
			const next = trail.slice(0, idx + 1);
			setTrail(next);
			log("navigate", next[next.length - 1].id);
		}
	};

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: 12,
				width: "100%",
			}}
			onClick={(e) => {
				const link = (e.target as HTMLElement).closest("a[href^='#']");
				if (link) {
					e.preventDefault();
					const href = link.getAttribute("href");
					if (href) navigateTo(href);
				}
			}}
		>
			{trail.length === 0 ? (
				<span style={{ fontSize: 12, color: "var(--muted-foreground)" }}>暂无路径层级</span>
			) : (
				<Breadcrumbs
					ariaLabel="文件导航"
					maxItems={maxItems}
					truncate
					siteUrl="https://valar.local"
					currentPath="/breadcrumbs"
					items={trail.map((item, i) => ({
						label: item.label,
						href: i < trail.length - 1 ? item.href : undefined,
						icon: renderIcon(item.icon),
					}))}
				/>
			)}
			<div style={{ display: "flex", gap: 8 }}>
				<button
					type="button"
					style={{
						padding: "4px 10px",
						border: "1px solid var(--border)",
						borderRadius: "var(--radius)",
						background: "var(--background)",
						color: "var(--foreground)",
						cursor: "pointer",
						fontSize: 12,
					}}
					onClick={() => {
						setTrail(defaultBreadcrumbTrail);
						log("reset", "trail");
					}}
				>
					重置路径
				</button>
			</div>
		</div>
	);
}

export default function ActionsOriginalDemo() {
	switch (demo) {
		case "button":
			return <OriginalButtonDemo />;
		case "button-group":
			return <OriginalButtonGroupDemo />;
		case "flux-button":
			return <OriginalFluxButtonDemo />;
		case "radial-button":
			return <OriginalRadialButtonDemo />;
		case "icon-bar":
			return <OriginalIconBarDemo />;
		case "theme-toggle":
			return <OriginalThemeToggleDemo />;
		case "tabs":
			return <OriginalTabsDemo />;
		case "breadcrumbs":
			return <OriginalBreadcrumbsDemo />;
		default:
			return <div>未知组件：{demo}</div>;
	}
}
