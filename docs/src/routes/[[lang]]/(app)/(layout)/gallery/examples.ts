import { UI_CATALOG, validateUi, type UiNode } from "$lib/agent/ui-catalog.js";
import type { Locale } from "$lib/i18n/config.js";

// Gallery captions only. The agent continues to read the original catalog.
const captions: Record<string, [string, string]> = {
	PageLayout: [
		"Page layout",
		"Use full width for lists, tables, boards and workspaces, or a narrow layout for settings, forms and details.",
	],
	PageHeader: [
		"Page header",
		"Give the page a short title. Put actions on the right, with at most one primary button.",
	],
	PageToolbar: [
		"Page toolbar",
		"Place search, filters, view switches and counts below the header. Use two groups for left- and right-aligned controls.",
	],
	PageSection: [
		"Page section",
		"Separate sections with whitespace by default. Use a single card surface for grouped content; do not nest cards.",
	],
	PropertyList: [
		"Property list",
		"Group PropertyRow children as settings with dividers or as read-only details.",
	],
	PropertyRow: [
		"Property row",
		"Show a switch or an action beside a setting, or a read-only value beside its label.",
	],
	Stack: [
		"Stack",
		"Arrange elements in a column or a wrapping row. Use justify=between to spread row items apart.",
	],
	SplitLayout: [
		"Split layout",
		"Pair a list or navigation pane with its detail view. The two panes stack on narrow screens.",
	],
	Grid: ["Grid", "Arrange two to four equal-width columns that stack on narrow screens."],
	Heading: ["Heading", "Use level 2 for a section title and level 3 for a subsection."],
	Text: ["Text", "Use a paragraph for explanatory text and a muted tone for secondary details."],
	Separator: ["Separator", "Separate two unrelated groups of content."],
	Button: [
		"Button",
		"Use one primary action per region, outline or secondary buttons for alternatives, and destructive buttons for risky actions.",
	],
	ButtonGroup: [
		"Button group",
		"Join two to four related actions, such as previous and next. Use small buttons with a consistent ghost or outline variant.",
	],
	Badge: ["Badge", "Mark a status, category or count with a short label."],
	Alert: ["Alert", "Draw attention to a message. Use the destructive variant for errors or risks."],
	AlertTitle: ["Alert title", "State the main point of an alert."],
	AlertDescription: ["Alert description", "Provide details about the alert."],
	Progress: ["Progress bar", "Show completion and provide an accessible label."],
	Spinner: ["Spinner", "Indicate that something is loading."],
	Kbd: ["Keycap", "Show a keyboard shortcut, such as ⌘K."],
	Avatar: ["Avatar", "Show a profile image, or initials when no image is available."],
	Empty: ["Empty state", "Explain why a list is empty and offer a next step."],
	Breadcrumb: ["Breadcrumb", "Show the current location. Leave the final item unlinked."],
	Card: ["Card", "Group related content in a bordered surface with at most one primary action."],
	CardHeader: ["Card header", "Group a card’s title, description and optional action."],
	CardTitle: ["Card title", "Name the card."],
	CardDescription: ["Card description", "Add a sentence below the title."],
	CardAction: ["Card action", "Place a button or badge at the top right of the header."],
	CardContent: ["Card content", "Place the main content of the card here."],
	CardFooter: ["Card footer", "Place action buttons at the bottom of the card."],
	SearchInput: [
		"Toolbar search",
		"Use a compact search field alongside toolbar buttons. It includes a clear control and can include a search action.",
	],
	FilterSelect: [
		"Toolbar filter",
		"Place a compact filter alongside a search field or buttons without a label above it.",
	],
	InputField: [
		"Labeled input",
		"Collect single-line text, email, passwords or numbers. A label is required.",
	],
	TextareaField: ["Labeled text area", "Collect multiline text, such as notes or feedback."],
	CheckboxField: ["Labeled checkbox", "Allow multiple selections or ask users to accept terms."],
	SwitchField: ["Labeled switch", "Toggle a setting that takes effect immediately."],
	SelectField: ["Labeled select", "Choose one of six or more fixed options."],
	RadioGroupField: ["Labeled radio group", "Show two to five mutually exclusive choices at once."],
	SliderField: ["Labeled slider", "Adjust a value within a known range."],
	InputOtpField: [
		"Verification code",
		"Enter a four- or six-digit code received by text or email.",
	],
	NumberField: ["Number field", "Enter a number with step controls or range limits."],
	TagsInputField: ["Tag input", "Enter multiple keywords, tags or email addresses."],
	DatePickerField: ["Date picker", "Choose a target date or scheduling period."],
	ComboboxField: ["Searchable combobox", "Search a long list of options or select multiple items."],
	Table: [
		"Table",
		"Display records with a shared structure. Each column key corresponds to a field in the rows.",
	],
	Tabs: ["Tabs", "Switch between related panels in one place. Use TabPanel children."],
	TabPanel: ["Tab panel", "Give each panel a unique value within its tab group."],
	Accordion: [
		"Accordion",
		"Collapse secondary content, such as frequently asked questions, into AccordionItem children.",
	],
	AccordionItem: ["Accordion item", "Keep the title visible when the content is collapsed."],
	Dialog: [
		"Dialog",
		"Open a short, focused form from a trigger button. It can be the primary action in a page header.",
	],
	AlertDialog: [
		"Confirmation dialog",
		"Confirm an irreversible action. Include a cancel button and name the specific action in the confirmation button.",
	],
	Sheet: [
		"Side panel",
		"Open details, editing controls or filters without losing the current list context.",
	],
	ItemList: [
		"Compact list",
		"Display tasks, inbox items or other compact rows separated by dividers. Use ItemRow children.",
	],
	ItemRow: [
		"List row",
		"Show an identifier, title and optional description on the left, with actions or status on the right. Mark the active row in a split view.",
	],
	MessageList: [
		"Message history",
		"Display a conversation or search results in context. Highlight matching text in ChatMessage children.",
	],
	ChatMessage: [
		"Chat message",
		"Show the sender, avatar, time and message. Align by sender role and optionally highlight a search match.",
	],
	Gauge: [
		"Usage gauge",
		"Show the percentage of a quota used. Usage over 100% switches to the danger color.",
	],
	Sparkline: [
		"Sparkline",
		"Show a compact trend for requests, activity or spending over 7–30 days.",
	],
	Skeleton: [
		"Loading skeleton",
		"Reserve space for loading rows, text or cards without covering the entire page.",
	],
	Stepper: ["Stepper", "Guide users through a sequence of steps in a form or wizard."],
	ToggleGroup: ["Toggle group", "Switch between two to six views or toolbar modes."],
};

const english: Record<string, string> = {
	工作区设置: "Workspace settings",
	重置: "Reset",
	保存更改: "Save changes",
	通知偏好: "Notification preferences",
	邮件通知: "Email notifications",
	桌面推送: "Desktop notifications",
	仅在浏览器授权后生效: "Requires browser permission",
	成员权限: "Member permissions",
	导出: "Export",
	邀请成员: "Invite members",
	搜索记录: "Search records",
	关键词或编号: "Keyword or ID",
	付款审批: "Payment approval",
	状态筛选: "Filter by status",
	全部状态: "All statuses",
	进行中: "In progress",
	"共 12 项": "12 items",
	命中切换: "Navigate matches",
	上一处: "Previous",
	下一处: "Next",
	工作区标识: "Workspace ID",
	成员数量: "Member count",
	示例标题: "Example heading",
	"一段说明文字。": "A short description.",
	主要操作: "Primary action",
	次要操作: "Secondary action",
	命中列表: "Search results",
	付款审批已提交复核: "Payment approval submitted for review",
	对话原文: "Conversation transcript",
	"这笔付款审批已经提交财务复核，预计下午完成。":
		"Finance is reviewing this payment approval and expects to finish this afternoon.",
	"第 2 / 3 处": "Match 2 of 3",
	左: "Left",
	右: "Right",
	账号设置: "Account settings",
	"修改后立即生效。": "Changes take effect immediately.",
	取消: "Cancel",
	命中跳转: "Navigate matches",
	草稿: "Draft",
	保存成功: "Changes saved",
	"更改已同步到所有设备。": "Your changes have synced to all devices.",
	提示: "Notice",
	"细节说明。": "Additional details.",
	上传进度: "Upload progress",
	还没有项目: "No projects yet",
	"新建一个项目开始使用。": "Create a project to get started.",
	新建项目: "Create project",
	首页: "Home",
	设置: "Settings",
	本月收入: "Revenue this month",
	"较上月增长 12%": "Up 12% from last month",
	查看明细: "View details",
	标题: "Title",
	一句说明: "A short description",
	新: "New",
	正文: "Body text",
	确定: "Confirm",
	搜索对话: "Search conversations",
	"关键词、发送人": "Keyword or sender",
	查询: "Search",
	按发送人筛选: "Filter by sender",
	全部成员: "All members",
	财务团队: "Finance team",
	邮箱: "Email",
	用于接收通知: "Used for notifications",
	反馈: "Feedback",
	说说你的想法: "Share your thoughts",
	我同意服务条款: "I agree to the terms of service",
	接收邮件通知: "Receive email notifications",
	每周一发送摘要: "Get a summary every Monday",
	语言: "Language",
	请选择语言: "Select a language",
	中文: "Chinese",
	套餐: "Plan",
	免费版: "Free",
	专业版: "Pro",
	音量: "Volume",
	短信验证码: "SMS verification code",
	"输入收到的 6 位数字": "Enter the six digits you received",
	人数上限: "Member limit",
	关联标签: "Related tags",
	线性规范: "Linear guidelines",
	输入后回车添加: "Type a tag and press Enter",
	目标日期: "Target date",
	选择日期: "Select a date",
	负责人: "Assignee",
	"搜索成员…": "Search members…",
	本周用量: "Usage this week",
	账号: "Account",
	概览: "Overview",
	概览内容: "Overview content",
	设置内容: "Settings content",
	内容: "Content",
	"如何退款？": "Can I get a refund?",
	"30 天内可退款。": "Refunds are available within 30 days.",
	"如何联系客服？": "How can I contact support?",
	"发邮件即可。": "Send us an email.",
	编辑资料: "Edit profile",
	"修改后点保存。": "Save your changes when you’re done.",
	名字: "Name",
	删除密钥: "Delete key",
	"删除 API 密钥": "Delete API key",
	"删除后使用该密钥的请求将立即失效，且无法恢复。":
		"Requests using this key will fail immediately. This cannot be undone.",
	查看详情: "View details",
	任务详情: "Task details",
	状态: "Status",
	待办任务: "Tasks",
	核对菜单键盘导航与焦点归位: "Check menu keyboard navigation and focus restoration",
	收敛空状态提示文案: "Simplify empty-state messages",
	待处理: "Pending",
	今日更新: "Updated today",
	"供应商合同附件已补齐，准备发起付款审批。":
		"The vendor contract attachments are complete. We’re ready to start the payment approval.",
	我: "Me",
	"已确认金额无误，这条付款审批请优先走加急通道。":
		"I’ve checked the amount. Please expedite this payment approval.",
	"付款审批单已通过初审。": "The payment approval passed its initial review.",
	命中: "Match",
	本月额度: "Monthly quota",
	"720 / 1,000 次": "720 / 1,000 requests",
	"近 7 天请求量": "Requests in the last 7 days",
	"128,450 次": "128,450 requests",
	基本信息: "Basic information",
	填写名称: "Enter a name",
	确认提交: "Confirm submission",
	核对配置: "Review settings",
	视图模式: "View mode",
	列表: "List",
	看板: "Board",
};

const textKeys = new Set([
	"label",
	"title",
	"description",
	"placeholder",
	"actionLabel",
	"triggerLabel",
	"cancelLabel",
	"confirmLabel",
	"content",
	"caption",
	"meta",
	"valueText",
	"highlight",
	"sender",
	"avatar",
]);
const translateText = (value: string) => (Object.hasOwn(english, value) ? english[value] : value);

function translatedExample(node: UiNode): UiNode {
	const props = { ...node.props };
	for (const [key, value] of Object.entries(props)) {
		if (
			typeof value === "string" &&
			(textKeys.has(key) ||
				(key === "value" && ["SearchInput", "PropertyRow", "Sparkline"].includes(node.type)))
		) {
			props[key] = translateText(value);
		} else if (["items", "options", "columns", "steps"].includes(key) && Array.isArray(value)) {
			props[key] = value.map((item) =>
				Object.fromEntries(
					Object.entries(item).map(([field, v]) => [
						field,
						textKeys.has(field) && typeof v === "string" ? translateText(v) : v,
					])
				)
			);
		} else if (node.type === "TagsInputField" && key === "defaultValue" && Array.isArray(value)) {
			props[key] = value.map(translateText);
		}
	}
	return {
		...node,
		...(node.props && { props }),
		...(node.children !== undefined && {
			children:
				typeof node.children === "string"
					? translateText(node.children)
					: node.children.map(translatedExample),
		}),
	};
}

export function galleryExamples(locale: Locale) {
	return UI_CATALOG.map((entry) => {
		const [name, useWhen] = locale === "en" ? captions[entry.type] : [entry.name, entry.useWhen];
		const result = validateUi(locale === "en" ? translatedExample(entry.example) : entry.example);
		return { type: entry.type, name, useWhen, result };
	});
}
