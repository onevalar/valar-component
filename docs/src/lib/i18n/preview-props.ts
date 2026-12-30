import { isBlock } from "$lib/blocks.js";
import { chineseAF } from "./preview-af.js";
import { chineseGR } from "./preview-gr.js";
import { chineseSZ } from "./preview-sz.js";
import type { Locale } from "./config.js";

// The examples have standalone English defaults. Only the docs preview supplies translated
// copy; copied code and installed components do not depend on the site locale.
const chinese: Readonly<Record<string, Record<string, unknown>>> = {
	...chineseAF,
	...chineseGR,
	...chineseSZ,
	"selection-toolbar-01": { chinese: true },
	"feedback-01": { chinese: true },
	"team-invitation-01": { chinese: true },
	"setup-checklist-01": { chinese: true },
	"ai-input-01": { chinese: true },
	"checkbox-group-01": { chinese: true },
	"command-palette-01": { chinese: true },
	"flux-button-01": { chinese: true },
	"theme-toggle-01": { chinese: true },
	"thinking-indicator-01": { chinese: true },
	"banner-01": { chinese: true },
	"faq-pro-01": { chinese: true },
	"favicon-badge-01": { chinese: true },
	"scroll-progress-01": { chinese: true },
	"sorted-table-01": { chinese: true },
	"timezone-01": { chinese: true },
	"issue-composer-demo": { chinese: true },
	"accordion-demo": {
		items: [
			{
				value: "shipping",
				trigger: "有哪些配送方式？",
				content: "可选择标准配送（5 至 7 天）、快速配送（2 至 3 天）或次日送达。国际订单免运费。",
			},
			{
				value: "returns",
				trigger: "退货政策是什么？",
				content:
					"收到商品后 30 天内可退货。商品须未经使用并保留原包装。退款会在 5 至 7 个工作日内处理。",
			},
			{
				value: "support",
				trigger: "如何联系客服？",
				content: "可通过电子邮件、在线聊天或电话联系我们。工作日内，我们会在 24 小时内回复。",
			},
		],
	},
	"accordion-basic": {
		items: [
			{
				value: "item-1",
				trigger: "如何重置密码？",
				content:
					"在登录页选择“忘记密码”，输入邮箱地址。我们会发送一封包含重置链接的邮件，链接在 24 小时内有效。",
			},
			{
				value: "item-2",
				trigger: "可以更改订阅方案吗？",
				content: "可以。你随时可以在账户设置中升级或降级方案，更改将在下一个账单周期生效。",
			},
			{
				value: "item-3",
				trigger: "支持哪些付款方式？",
				content: "支持主流信用卡、PayPal 和银行转账。所有款项均由我们的支付合作伙伴安全处理。",
			},
		],
	},
	"accordion-multiple": {
		items: [
			{
				value: "notifications",
				trigger: "通知设置",
				content: "选择接收通知的方式，例如通过邮件了解更新，或在移动设备上接收推送通知。",
			},
			{
				value: "privacy",
				trigger: "隐私与安全",
				content:
					"你可以启用双重认证、管理已连接的设备、查看活跃会话，并设置数据共享偏好。也可以下载自己的数据或删除账户。",
			},
			{
				value: "billing",
				trigger: "账单与订阅",
				content:
					"查看当前方案、付款记录和即将出具的账单。你可以更新付款方式、更改订阅级别或取消订阅。",
			},
		],
	},
	"accordion-disabled": {
		items: [
			{
				value: "item-1",
				trigger: "如何查看账户历史记录？",
				content: "在控制台的“账户历史记录”中，可以查看所有交易、方案变更和支持工单。",
			},
			{
				value: "item-2",
				trigger: "高级功能说明",
				content: "本节介绍高级功能。升级方案后即可查看。",
			},
			{
				value: "item-3",
				trigger: "如何更新邮箱地址？",
				content: "请在账户设置中修改邮箱地址。新邮箱会收到验证邮件，请按邮件提示确认更改。",
			},
		],
	},
	"accordion-borders": {
		items: [
			{
				value: "billing",
				trigger: "如何计费？",
				content:
					"支持按月或按年订阅，每个周期开始时扣款，可随时取消。所有方案均包含自动备份、全天候支持，且团队成员数量不限。",
			},
			{
				value: "security",
				trigger: "我的数据安全吗？",
				content:
					"我们使用端到端加密，符合 SOC 2 Type II 要求，并定期接受第三方安全审计。存储和传输中的数据均使用行业标准协议加密。",
			},
			{
				value: "integration",
				trigger: "支持哪些集成？",
				content:
					"可连接 Slack、Zapier、Salesforce、HubSpot 等 500 多种工具。你也可以通过 REST API 和 Webhook 构建自定义集成。",
			},
		],
	},
	"accordion-card": {
		title: "订阅与账单",
		description: "有关账户、订阅方案、付款和取消订阅的常见问题。",
		items: [
			{
				value: "plans",
				trigger: "有哪些订阅方案？",
				content:
					"入门版每月 9 美元，专业版每月 29 美元，企业版每月 99 美元。方案级别越高，可用的存储空间、API 权限、优先支持和团队协作功能越多。",
			},
			{
				value: "billing",
				trigger: "何时扣款？",
				content:
					"每个账单周期开始时自动扣款。支持主流信用卡和 PayPal，企业客户还可使用 ACH 转账。每次付款后，我们会通过邮件发送发票。",
			},
			{
				value: "cancel",
				trigger: "如何取消订阅？",
				content:
					"可随时在账户设置中取消订阅，无需支付手续费或违约金。现有权限将保留至当前账单周期结束。",
			},
		],
	},
	"button-demo": {
		create: "创建团队",
		exportCsv: "导出 CSV",
		customize: "自定义侧栏",
		unread: "仅显示未读",
	},
	"button-size": { extraSmall: "特小", small: "小", regular: "默认", large: "大", submit: "提交" },
	"button-default": { label: "按钮" },
	"button-outline": { label: "描边" },
	"button-secondary": { label: "次要" },
	"button-ghost": { label: "幽灵" },
	"button-destructive": { label: "危险" },
	"button-link": { label: "链接" },
	"button-icon": { label: "提交" },
	"button-with-icon": { branch: "新建分支", fork: "派生仓库" },
	"button-loading": {
		saveLabel: "保存更改",
		saving: "正在保存",
		setTeam: "设置团队",
		savingStatus: "正在保存更改",
		savedStatus: "已保存更改",
	},
	"button-group-demo": {
		toolbar: "消息工具栏",
		navigation: "消息导航",
		back: "返回",
		archiveOrReport: "归档或举报消息",
		archive: "归档",
		report: "举报",
		moreActions: "稍后提醒和更多消息操作",
		snooze: "稍后提醒",
		more: "更多选项",
		markRead: "标为已读",
		addCalendar: "添加到日历",
		addList: "添加到列表",
		labelAs: "添加标签",
		personal: "个人",
		work: "工作",
		other: "其他",
		trash: "移到废纸篓",
	},
	"button-as-link": { open: "打开示例", unavailable: "不可用的链接" },
	"button-group-orientation-demo": {
		controls: "媒体控制",
		increase: "增大音量",
		decrease: "减小音量",
	},
	"button-group-size-demo": {
		smallExamples: "小号按钮示例",
		defaultExamples: "默认按钮示例",
		largeExamples: "大号按钮示例",
		small: "小号",
		regular: "默认",
		large: "大号",
		button: "按钮",
		group: "组",
		add: "添加",
	},
	"button-group-nested-demo": {
		controls: "聊天操作",
		addContent: "添加聊天内容",
		add: "添加",
		compose: "撰写聊天消息",
		message: "消息",
		placeholder: "发送消息…",
		voice: "语音模式",
	},
	"button-group-separator-demo": { actions: "剪贴板操作", copy: "复制", paste: "粘贴" },
	"button-group-split-demo": { actions: "分段按钮操作", button: "按钮", add: "添加" },
	"button-group-pill-demo": {
		actions: "议题提示词操作",
		prepare: "准备议题提示词",
		choose: "选择编程工具",
		editor: "编辑器",
		terminal: "终端",
		prepared: "已为{tool}准备好议题提示词。",
	},
	"button-group-input-demo": {
		controls: "搜索控件",
		query: "搜索内容",
		placeholder: "搜索…",
		search: "搜索",
	},
	"button-group-input-group-demo": {
		composer: "消息编辑器",
		addContent: "添加消息内容",
		add: "添加",
		inputs: "文字和语音输入",
		message: "消息",
		record: "录制并发送语音…",
		send: "发送消息…",
		voice: "语音模式",
		tooltip: "语音模式",
	},
	"button-group-dropdown-menu-demo": {
		actions: "会话操作",
		follow: "关注",
		more: "更多会话操作",
		mute: "静音会话",
		read: "标为已读",
		report: "举报会话",
		block: "屏蔽用户",
		share: "分享会话",
		copy: "复制会话",
		remove: "删除会话",
	},
	"button-group-select-demo": {
		transfer: "转账",
		details: "付款详情",
		currencyLabel: "币种：",
		usd: "美元",
		euro: "欧元",
		pound: "英镑",
		amount: "金额",
		sendPayment: "发送付款",
		send: "发送",
	},
	"button-group-popover-demo": {
		actions: "Copilot 任务操作",
		open: "打开任务面板",
		title: "使用 Copilot 创建任务",
		description: "用自然语言描述你的任务。",
		task: "任务描述",
		placeholder: "我需要…",
		review: "Copilot 将创建拉取请求，供你审阅。",
	},
};

export function previewProps(name: string, locale: Locale) {
	if (name === "chart-bar-interactive" || isBlock(name)) return { chinese: locale === "zh" };
	return locale === "zh" ? chinese[name] : undefined;
}
