export type AdvancedSceneSlug =
	| "my-issues"
	| "projects"
	| "inbox"
	| "new-issue"
	| "settings"
	| "agent";

export type AdvancedSceneMeta = {
	slug: AdvancedSceneSlug;
	blockName: string;
	title: { zh: string; en: string };
	description: { zh: string; en: string };
	demo: string;
	components: readonly string[];
	keywords: readonly string[];
};

export type AdvancedModuleMeta = {
	slug: "issue-detail" | "issue-composer";
	title: { zh: string; en: string };
	description: { zh: string; en: string };
	demo: string;
	components: readonly string[];
	keywords: readonly string[];
};

export type AdvancedAiPrimitiveMeta = {
	slug: "bubble" | "attachment" | "message-scroller" | "marker" | "trace" | "questionnaire";
	title: { zh: string; en: string };
	description: { zh: string; en: string };
	demo: string;
	keywords: readonly string[];
};

export type AdvancedCompositionMeta = {
	slug: string;
	title: { zh: string; en: string };
	description: { zh: string; en: string };
	page: string;
	hash: { zh: string; en: string };
	demo: string;
	keywords: readonly string[];
};

export const ADVANCED_SCENES: readonly AdvancedSceneMeta[] = [
	{
		slug: "my-issues",
		blockName: "my-issues-01",
		title: { zh: "我的问题工作台", en: "My issues workspace" },
		description: {
			zh: "多视图切换、状态与优先级组合筛选、排序分组、空态与问题详情协作面板。",
			en: "Multi-view tabs, status & priority filters, grouping, empty states, and issue detail editing.",
		},
		demo: "item-issue-row",
		components: ["tabs", "popover", "command", "item", "badge", "empty", "button", "issue-detail", "issue-composer"],
		keywords: ["issues", "my issues", "问题列表", "筛选", "分组", "工单", "详情"],
	},
	{
		slug: "projects",
		blockName: "projects-01",
		title: { zh: "项目管理（列表 / 看板 / 时间线）", en: "Projects (List / Board / Timeline)" },
		description: {
			zh: "列表、跨列拖拽看板与带里程碑和依赖冲突提示的时间线视图，支持保存视图。",
			en: "Synchronized list, drag-and-drop board, and timeline views with milestones, dependencies, and saved views.",
		},
		demo: "scene-projects-card-preview",
		components: ["tabs", "table", "card", "calendar", "date-picker", "popover", "command", "dialog", "button"],
		keywords: ["projects", "kanban", "timeline", "项目管理", "看板", "时间线", "里程碑", "拖拽"],
	},
	{
		slug: "inbox",
		blockName: "inbox-01",
		title: { zh: "收件箱通知中心", en: "Inbox notifications" },
		description: {
			zh: "双栏分栏通知列表、可配置优先规则、快捷键切换已读与暂缓，并联动问题详情。",
			en: "Split-pane notifications, priority rules, read/snooze shortcuts, and inline issue detail collaboration.",
		},
		demo: "resizable-inbox",
		components: ["resizable", "scroll-area", "popover", "dropdown-menu", "badge", "empty", "button", "issue-detail"],
		keywords: ["inbox", "notifications", "收件箱", "通知", "分栏", "暂缓", "快捷键"],
	},
	{
		slug: "new-issue",
		blockName: "new-issue-01",
		title: { zh: "新建问题弹窗", en: "New issue composer" },
		description: {
			zh: "紧凑与展开两种输入模式，包含状态、优先级、附件选择与连续创建交互。",
			en: "Compact and expanded composer dialog with status, priority, attachments, and create-more flow.",
		},
		demo: "scene-issue-composer-card-preview",
		components: ["dialog", "input", "textarea", "switch", "popover", "command", "tooltip", "button", "issue-composer"],
		keywords: ["new issue", "composer", "modal", "新建问题", "弹窗", "创建表单"],
	},
	{
		slug: "settings",
		blockName: "settings-01",
		title: { zh: "工作区设置页", en: "Workspace settings" },
		description: {
			zh: "双栏设置导航、设置卡片行布局、主题选择下拉、开关及锁定禁用状态。",
			en: "Two-column settings navigation, settings card rows, theme select, switches, and locked states.",
		},
		demo: "card-settings",
		components: ["sidebar", "card", "field", "label", "select", "switch", "separator"],
		keywords: ["settings", "preferences", "设置页", "偏好设置", "表单行", "双栏"],
	},
	{
		slug: "agent",
		blockName: "agent-01",
		title: { zh: "AI 助手工作台", en: "Agent chat workspace" },
		description: {
			zh: "新对话与历史会话、示例触发卡片、附件上传、流式回复、工具反馈与消息滚动。",
			en: "Conversation history, prompt cards, file attachments, streaming replies, tool steps, and message scroller.",
		},
		demo: "chat-card-preview",
		components: ["message-scroller", "message", "bubble", "attachment", "card", "dropdown-menu", "tooltip", "button"],
		keywords: ["agent", "ai", "chat", "助手", "对话", "流式回复", "附件"],
	},
] as const;

export const ADVANCED_MODULES: readonly AdvancedModuleMeta[] = [
	{
		slug: "issue-detail",
		title: { zh: "问题详情与协作面板", en: "Issue Detail" },
		description: {
			zh: "编辑问题标题与富文本描述，管理状态属性、活动时间线、表情回应、订阅与已解决讨论串。",
			en: "Edit issue title and rich text, manage properties, activity timeline, emoji reactions, subscriptions, and resolved threads.",
		},
		demo: "scene-issue-detail-card-preview",
		components: ["breadcrumb", "button", "input", "badge", "popover", "command", "dropdown-menu", "tooltip", "separator"],
		keywords: ["issue detail", "comments", "activity", "问题详情", "评论", "活动时间线", "富文本"],
	},
	{
		slug: "issue-composer",
		title: { zh: "问题创建器弹窗", en: "Issue Composer" },
		description: {
			zh: "可复用在任意列表或快捷键入口中的新建问题弹窗模块，支持草稿回调与连续创建。",
			en: "Reusable issue creation dialog with expandable editor, metadata pickers, attachments, and continuous creation.",
		},
		demo: "scene-issue-composer-card-preview",
		components: ["dialog", "button", "input", "textarea", "switch", "popover", "command", "tooltip"],
		keywords: ["issue composer", "dialog", "create issue", "问题创建", "弹窗模块", "草稿"],
	},
] as const;

export const ADVANCED_AI_PRIMITIVES: readonly AdvancedAiPrimitiveMeta[] = [
	{
		slug: "bubble",
		title: { zh: "消息气泡", en: "Bubble" },
		description: {
			zh: "用于 AI 对话中区分用户消息与回复表面的消息气泡容器。",
			en: "Conversation bubble surface for user prompts and assistant turns.",
		},
		demo: "bubble-demo",
		keywords: ["bubble", "chat", "message", "气泡", "对话", "消息"],
	},
	{
		slug: "attachment",
		title: { zh: "对话附件", en: "Attachment" },
		description: {
			zh: "用于对话输入与消息中的文件、图片附件胶囊与上传状态。",
			en: "Compact file and image attachment chips with upload states for chat.",
		},
		demo: "attachment-demo",
		keywords: ["attachment", "file", "upload", "附件", "上传", "图片"],
	},
	{
		slug: "message-scroller",
		title: { zh: "消息滚动容器", en: "Message Scroller" },
		description: {
			zh: "面向流式对话的滚动容器：锚定轮次、自动贴底与快速回底。",
			en: "Conversation scroll container with turn anchoring and scroll-to-bottom control.",
		},
		demo: "message-scroller-card-preview",
		keywords: ["scroller", "scroll", "stream", "chat", "消息滚动", "流式"],
	},
	{
		slug: "marker",
		title: { zh: "对话状态标记", en: "Marker" },
		description: {
			zh: "在对话时间线中插入行内状态、系统事件与上下文分隔标记。",
			en: "Inline status indicators, system notices, and timeline dividers in chat.",
		},
		demo: "marker-demo",
		keywords: ["marker", "status", "divider", "标记", "状态", "分隔"],
	},
	{
		slug: "trace",
		title: { zh: "推理调用链", en: "Trace" },
		description: {
			zh: "用于承载 AI 思考步骤、工具调用与引用来源的折叠轨迹组件。",
			en: "Collapsible step trace for reasoning, tool calls, and referenced sources.",
		},
		demo: "trace-demo",
		keywords: ["trace", "steps", "tool", "reasoning", "调用链", "推理"],
	},
	{
		slug: "questionnaire",
		title: { zh: "多步问答", en: "Questionnaire" },
		description: {
			zh: "智能体向用户发起结构化确认与多步选择的交互式问答卡片。",
			en: "Structured multi-step clarification and confirmation card for agent flows.",
		},
		demo: "questionnaire-card-preview",
		keywords: ["questionnaire", "clarify", "agent", "问卷", "多步问答", "确认"],
	},
] as const;

export const ADVANCED_COMPOSITIONS: readonly AdvancedCompositionMeta[] = [
	{
		slug: "team-invitation-01",
		title: { zh: "团队成员邀请", en: "Team invitations" },
		description: {
			zh: "支持邮箱录入、角色分配与待接受邀请列表的协作表单。",
			en: "Member invitation workflow with email input, role picker, and pending list.",
		},
		page: "/docs/installation/collaboration-examples",
		hash: { zh: "团队邀请", en: "team-invitations" },
		demo: "team-invitation-01",
		keywords: ["team", "invite", "members", "团队邀请", "成员管理"],
	},
	{
		slug: "setup-checklist-01",
		title: { zh: "工作区引导清单", en: "Setup checklist" },
		description: {
			zh: "带完成度进度条与分步勾选的新手引导检查清单。",
			en: "Onboarding checklist with live completion progress and toggleable steps.",
		},
		page: "/docs/installation/collaboration-examples",
		hash: { zh: "设置清单", en: "setup-checklist" },
		demo: "setup-checklist-01",
		keywords: ["checklist", "onboarding", "setup", "设置清单", "引导"],
	},
	{
		slug: "feedback-01",
		title: { zh: "意见反馈表单", en: "Feedback form" },
		description: {
			zh: "结合星级评分与文字说明的轻量产品反馈收集卡片。",
			en: "Lightweight product feedback card combining star rating and notes.",
		},
		page: "/docs/installation/collaboration-examples",
		hash: { zh: "反馈", en: "feedback" },
		demo: "feedback-01",
		keywords: ["feedback", "rating", "form", "反馈", "评分"],
	},
	{
		slug: "selection-toolbar-01",
		title: { zh: "文本选区工具栏", en: "Selection toolbar" },
		description: {
			zh: "选中文本后弹出格式操作条，支持加粗与斜体快捷键。",
			en: "Contextual formatting toolbar for selected text with bold/italic shortcuts.",
		},
		page: "/docs/installation/collaboration-examples",
		hash: { zh: "选区工具栏", en: "selection-toolbar" },
		demo: "selection-toolbar-01",
		keywords: ["selection", "toolbar", "editor", "选区工具栏", "富文本"],
	},
	{
		slug: "faq-pro-01",
		title: { zh: "可搜索常见问题", en: "Searchable FAQ" },
		description: {
			zh: "输入关键词实时过滤并自动展开匹配项的问答折叠区。",
			en: "Filterable FAQ accordion that narrows and expands matching answers.",
		},
		page: "/docs/installation/display-examples",
		hash: { zh: "搜索问答", en: "searchable-faq" },
		demo: "faq-pro-01",
		keywords: ["faq", "accordion", "search", "问答", "搜索"],
	},
	{
		slug: "sorted-table-01",
		title: { zh: "表格排序与分页", en: "Sortable paginated table" },
		description: {
			zh: "支持列排序联动页码重置的紧凑任务数据表格。",
			en: "Compact data table with column sorting synchronized to pagination.",
		},
		page: "/docs/installation/display-examples",
		hash: { zh: "表格排序与分页", en: "sorted-pages" },
		demo: "sorted-table-01",
		keywords: ["table", "sort", "pagination", "表格", "排序", "分页"],
	},
	{
		slug: "timezone-01",
		title: { zh: "世界时钟对照", en: "World clocks" },
		description: {
			zh: "多时区城市实时对照，支持 12/24 小时制即时切换。",
			en: "Multi-city timezone comparison with instant 12/24-hour toggle.",
		},
		page: "/docs/installation/display-examples",
		hash: { zh: "世界时钟", en: "world-clocks" },
		demo: "timezone-01",
		keywords: ["timezone", "clock", "time", "世界时钟", "时区"],
	},
] as const;

export function findAdvancedScene(slug: string): AdvancedSceneMeta | undefined {
	return ADVANCED_SCENES.find((scene) => scene.slug === slug);
}
