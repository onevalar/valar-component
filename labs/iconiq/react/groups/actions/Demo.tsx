import { useState } from "react";
import { Button } from "@valar/react-ui/button";
import { ButtonGroup, ButtonGroupText } from "@valar/react-ui/button-group";
import { ToggleGroup, ToggleGroupItem } from "@valar/react-ui/toggle-group";
import { Switch } from "@valar/react-ui/switch";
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
import { demo, disabled, empty, log, reference } from "../../../fixture";
import {
	buttonGroupActions,
	caseName,
	defaultBreadcrumbTrail,
	iconBarItems,
	segmentedOptions,
	tabItems,
	wait,
} from "../../../groups/actions/data";
import "../../../groups/actions/actions.css";
import {
	ActionButton,
	ActionButtonGroup,
	AnimatedTabs,
	Breadcrumbs,
	FluxButton,
	IconBar,
	RadialButton,
	SegmentedControl,
	ThemeToggle,
} from "./components";
import { ActionIcon } from "./Icons";

function ReactButtonView() {
	const [saved, setSaved] = useState(false);

	if (reference) {
		if (caseName === "variants") {
			const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
			return (
				<div className="act-row">
					{variants.map((v) => (
						<Button key={v} variant={v} size="sm" onClick={() => log("click", v)}>
							{v}
						</Button>
					))}
				</div>
			);
		}
		return (
			<div className="act-stack">
				<div className="act-row">
					<Button disabled={disabled} onClick={() => log("click", "primary")}>
						新建任务
					</Button>
					<Button
						variant="outline"
						disabled={disabled}
						onClick={() => {
							setSaved((p) => {
								const next = !p;
								log("toggle", next ? "已保存草稿" : "保存");
								return next;
							});
						}}
					>
						{saved ? "已保存草稿" : "保存"}
					</Button>
				</div>
				<div className="act-row">
					<Button variant="secondary" size="sm" disabled={disabled} onClick={() => log("click", "secondary")}>
						次操作
					</Button>
					<Button variant="link" size="sm" disabled={disabled} onClick={() => log("click", "link")}>
						查看文档
					</Button>
				</div>
			</div>
		);
	}

	if (caseName === "variants") {
		const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
		return (
			<div className="act-row">
				{variants.map((v) => (
					<ActionButton key={v} variant={v} size="sm" onClick={() => log("click", v)}>
						{v}
					</ActionButton>
				))}
			</div>
		);
	}

	return (
		<div className="act-stack">
			<div className="act-row">
				<ActionButton disabled={disabled} icon="spark" onClick={() => log("click", "primary")}>
					新建任务
				</ActionButton>
				<ActionButton
					variant="outline"
					disabled={disabled}
					animateSize
					onClick={() => {
						setSaved((p) => {
							const next = !p;
							log("toggle", next ? "已保存草稿" : "保存");
							return next;
						});
					}}
				>
					{saved ? "已保存草稿" : "保存"}
				</ActionButton>
			</div>
			<div className="act-row">
				<ActionButton variant="secondary" size="sm" disabled={disabled} onClick={() => log("click", "secondary")}>
					次操作
				</ActionButton>
				<ActionButton variant="link" size="sm" disabled={disabled} onClick={() => log("click", "link")}>
					查看文档
				</ActionButton>
			</div>
		</div>
	);
}

function ReactButtonGroupView() {
	const orientation = caseName === "vertical" ? "vertical" : "horizontal";
	const [period, setPeriod] = useState("week");

	if (reference) {
		return (
			<div className="act-stack">
				<ButtonGroup orientation={orientation}>
					{segmentedOptions.map((opt) => (
						<Button
							key={opt.value}
							variant={period === opt.value ? "secondary" : "outline"}
							size="sm"
							disabled={disabled || opt.disabled}
							onClick={() => {
								setPeriod(opt.value);
								log("change", opt.value);
							}}
						>
							{opt.label}
						</Button>
					))}
				</ButtonGroup>
				<ButtonGroup orientation={orientation}>
					<ButtonGroupText>操作</ButtonGroupText>
					{buttonGroupActions.map((act) => (
						<Button key={act.id} variant="outline" size="sm" disabled={disabled} onClick={() => log("click", act.id)}>
							{act.label}
						</Button>
					))}
				</ButtonGroup>
			</div>
		);
	}

	return (
		<div className="act-stack">
			<SegmentedControl
				ariaLabel="统计周期"
				name="period"
				orientation={orientation}
				disabled={disabled}
				options={segmentedOptions}
				value={period}
				onValueChange={(next) => {
					setPeriod(next);
					log("change", next);
				}}
			/>
			<ActionButtonGroup
				label="操作"
				orientation={orientation}
				disabled={disabled}
				actions={buttonGroupActions}
				onAction={(id) => log("click", id)}
			/>
		</div>
	);
}

function ReactFluxButtonView() {
	const shouldFail = caseName === "error";
	const [busy, setBusy] = useState(false);

	if (reference) {
		return (
			<div className="act-stack">
				<Button
					disabled={disabled || busy}
					aria-busy={busy || undefined}
					onClick={async () => {
						setBusy(true);
						log("start", shouldFail ? "error" : "ok");
						await wait(450);
						setBusy(false);
						log(shouldFail ? "error" : "complete", shouldFail ? "模拟失败" : "success");
					}}
				>
					{busy ? "处理中…" : shouldFail ? "同步配置" : "部署发布"}
				</Button>
				<span className="act-meta">现有 Button 无自动成功态与宽度过渡</span>
			</div>
		);
	}

	return (
		<div className="act-stack">
			<FluxButton
				disabled={disabled}
				idleLabel={shouldFail ? "同步配置" : "部署发布"}
				loadingLabel="处理中…"
				successLabel="发布完成"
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
			<span className="act-meta">
				{shouldFail ? "点击后模拟失败并自动回退" : "空闲 → 加载 → 成功 → 回缩"}
			</span>
		</div>
	);
}

function ReactRadialButtonView() {
	const isLoading = caseName === "loading";

	if (reference) {
		return (
			<div className="act-stack">
				<Button
					variant="outline"
					disabled={disabled || isLoading}
					aria-busy={isLoading || undefined}
					onClick={() => log("click", "radial")}
				>
					{isLoading ? "加载中…" : "立即体验"}
				</Button>
				<span className="act-meta">现有 Button 仅底色切换，无径向扩散</span>
			</div>
		);
	}

	return (
		<div className="act-stack">
			<RadialButton disabled={disabled} loading={isLoading} onClick={() => log("click", "radial")}>
				{isLoading ? "加载中…" : "立即体验"}
			</RadialButton>
			<span className="act-meta">
				{isLoading ? "aria-busy=true 且锁定交互" : "悬停或聚焦触发径向填充"}
			</span>
		</div>
	);
}

function ReactIconBarView() {
	const [selected, setSelected] = useState<string | null>(caseName === "selected" ? "search" : null);

	if (reference) {
		return (
			<div className="act-stack">
				<ToggleGroup
					type="single"
					variant="outline"
					value={selected ?? ""}
					onValueChange={(next: string) => {
						const v = next || null;
						setSelected(v);
						log("change", v ?? "none");
					}}
				>
					{iconBarItems.map((item) => (
						<ToggleGroupItem
							key={item.value}
							value={item.value}
							aria-label={item.label}
							disabled={disabled || item.disabled}
						>
							<ActionIcon name={item.icon} />
						</ToggleGroupItem>
					))}
				</ToggleGroup>
				<span className="act-meta">当前选中：{selected ?? "无"}</span>
			</div>
		);
	}

	return (
		<div className="act-stack">
			<IconBar
				items={iconBarItems}
				value={selected}
				disabled={disabled}
				onValueChange={(next) => {
					setSelected(next);
					log("change", next ?? "none");
				}}
			/>
			<span className="act-meta">当前选中：{selected ?? "无"}</span>
		</div>
	);
}

function ReactThemeToggleView() {
	const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

	if (reference) {
		return (
			<div className="act-stack">
				<Switch
					aria-label="切换浅色与深色"
					checked={isDark}
					disabled={disabled}
					onCheckedChange={(next: boolean) => {
						setIsDark(next);
						log("change", next ? "dark" : "light");
					}}
				/>
				<span className="act-meta">当前主题状态：{isDark ? "深色" : "浅色"}</span>
			</div>
		);
	}

	if (caseName === "sizes") {
		return (
			<div className="act-row">
				{(["sm", "md", "lg"] as const).map((sz) => (
					<ThemeToggle
						key={sz}
						size={sz}
						ariaLabel={`切换主题 ${sz}`}
						pressed={isDark}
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
		<div className="act-stack">
			<ThemeToggle
				disabled={disabled}
				pressed={isDark}
				onPressedChange={(next) => {
					setIsDark(next);
					log("change", next ? "dark" : "light");
				}}
			/>
			<span className="act-theme-preview">
				<ActionIcon name={isDark ? "moon" : "sun"} />
				当前主题状态：{isDark ? "深色" : "浅色"}
			</span>
		</div>
	);
}

function ReactTabsView() {
	const variant = caseName === "underline" ? "underline" : "pill";
	const orientation = caseName === "vertical" ? "vertical" : "horizontal";
	const [active, setActive] = useState("overview");

	if (reference) {
		return (
			<div style={{ width: "100%" }}>
				<Tabs
					value={active}
					orientation={orientation}
					disabled={disabled}
					onValueChange={(next: string) => {
						setActive(next);
						log("change", next);
					}}
				>
					<TabsList variant={variant === "underline" ? "line" : "default"}>
						{tabItems.map((tab) => (
							<TabsTrigger key={tab.value} value={tab.value} disabled={disabled || tab.disabled}>
								{tab.label}
							</TabsTrigger>
						))}
					</TabsList>
					{tabItems.map((tab) => (
						<TabsContent key={tab.value} value={tab.value}>
							<div className="act-tabs-panel">
								<p className="act-tabs-panel-title">{tab.title}</p>
								<p className="act-tabs-panel-body">{tab.body}</p>
							</div>
						</TabsContent>
					))}
				</Tabs>
			</div>
		);
	}

	return (
		<AnimatedTabs
			items={tabItems}
			value={active}
			variant={variant}
			orientation={orientation}
			disabled={disabled}
			onValueChange={(next) => {
				setActive(next);
				log("change", next);
			}}
		/>
	);
}

function ReactBreadcrumbsView() {
	const [trail, setTrail] = useState(() => (empty ? [] : defaultBreadcrumbTrail));
	const maxItems = caseName === "expanded" ? undefined : 3;

	if (reference) {
		return (
			<div className="act-stack">
				{trail.length === 0 ? (
					<span className="act-meta">暂无路径层级</span>
				) : (
					<Breadcrumb>
						<BreadcrumbList>
							<BreadcrumbItem>
								<BreadcrumbLink
									href={trail[0].href}
									onClick={(e) => {
										e.preventDefault();
										setTrail([trail[0]]);
										log("navigate", trail[0].id);
									}}
								>
									{trail[0].label}
								</BreadcrumbLink>
							</BreadcrumbItem>
							{trail.length > 2 ? (
								<>
									<BreadcrumbSeparator />
									<BreadcrumbItem>
										<BreadcrumbEllipsis />
									</BreadcrumbItem>
								</>
							) : null}
							{trail.length > 1 ? (
								<>
									<BreadcrumbSeparator />
									<BreadcrumbItem>
										<BreadcrumbPage>{trail[trail.length - 1].label}</BreadcrumbPage>
									</BreadcrumbItem>
								</>
							) : null}
						</BreadcrumbList>
					</Breadcrumb>
				)}
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						setTrail(defaultBreadcrumbTrail);
						log("reset", "trail");
					}}
				>
					重置路径
				</Button>
			</div>
		);
	}

	return (
		<div className="act-stack">
			<Breadcrumbs
				items={trail}
				maxItems={maxItems}
				truncate
				onNavigate={(item) => {
					const idx = trail.findIndex((t) => t.id === item.id);
					if (idx >= 0) {
						setTrail(trail.slice(0, idx + 1));
						log("navigate", item.id);
					}
				}}
			/>
			<ActionButton
				variant="outline"
				size="sm"
				onClick={() => {
					setTrail(defaultBreadcrumbTrail);
					log("reset", "trail");
				}}
			>
				重置路径
			</ActionButton>
		</div>
	);
}

export default function ActionsReactDemo() {
	switch (demo) {
		case "button":
			return <ReactButtonView />;
		case "button-group":
			return <ReactButtonGroupView />;
		case "flux-button":
			return <ReactFluxButtonView />;
		case "radial-button":
			return <ReactRadialButtonView />;
		case "icon-bar":
			return <ReactIconBarView />;
		case "theme-toggle":
			return <ReactThemeToggleView />;
		case "tabs":
			return <ReactTabsView />;
		case "breadcrumbs":
			return <ReactBreadcrumbsView />;
		default:
			return <div>未知组件：{demo}</div>;
	}
}
