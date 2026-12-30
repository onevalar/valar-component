import {
	designFields,
	duration,
	easing,
	elevation,
	focusTone,
	hint,
	ink,
	justify,
	leading,
	line,
	lineWidth,
	numeric,
	select,
	style,
	surface,
	tracking,
	typeScale,
	weight,
	type Label,
	type Menu,
} from "./fields.js";

const frame: Label = ["窗体与展开", "Window and expansion"];
const appearance: Label = ["外观与遮罩", "Surface and backdrop"];
const header: Label = ["标题栏", "Header"];
const title: Label = ["问题标题", "Issue title"];
const body: Label = ["描述与校验", "Description and validation"];
const chips: Label = ["属性按钮", "Property buttons"];
const menu: Label = ["状态与优先级菜单", "Status and priority menus"];
const files: Label = ["附件", "Attachments"];
const footer: Label = ["底部操作栏", "Action bar"];
const submit: Label = ["创建按钮", "Create button"];
const motion: Label = ["过渡动效", "Transitions"];
const radius: Menu = {
	...style,
	sm: ["小", "Small", "var(--radius-sm)"],
	md: ["中", "Medium", "var(--radius-md)"],
	lg: ["大", "Large", "var(--radius-lg)"],
	xl: ["特大", "Extra large", "var(--radius-xl)"],
	full: ["胶囊", "Pill", "9999px"],
};
const typography = (section: Label, prefix: string, [zh, en]: Label) => [
	select(section, prefix + "Size", [zh + "字号", en + " size"], typeScale),
	select(section, prefix + "Weight", [zh + "字重", en + " weight"], weight),
	select(section, prefix + "Leading", [zh + "行高", en + " line height"], leading),
	select(section, prefix + "Tracking", [zh + "字距", en + " tracking"], tracking),
	select(section, prefix + "Color", [zh + "文字色", en + " color"], ink),
];

export const composerFields = [
	{
		...numeric(frame, "height", ["收起时内容高度", "Collapsed content height"], 262, 220, 540, 2),
		bounds: (v: Record<string, string | number>) => ({
			min: Math.max(220, 2 * Math.ceil((Number(v.headerHeight) + Number(v.footerHeight) + 96) / 2)),
		}),
	},
	numeric(frame, "offset", ["收起时顶部距离", "Collapsed top"], 13, 2, 25, 1, "svh"),
	hint(
		numeric(frame, "expandedWidth", ["展开时最大宽度", "Expanded max width"], 820, 820, 1280, 10),
		["点击预览中的展开按钮，检查展开尺寸。", "Expand the editor in the preview to see this size."]
	),
	numeric(
		frame,
		"expandedHeight",
		["展开时最大内容高度", "Expanded content height limit"],
		800,
		540,
		1200,
		10
	),
	numeric(
		frame,
		"expandedRatio",
		["展开时视口占比", "Expanded viewport share"],
		88,
		62,
		96,
		1,
		"svh"
	),
	numeric(frame, "expandedOffset", ["展开时顶部距离", "Expanded top"], 6, 1, 15, 1, "svh"),
	numeric(frame, "gutter", ["窗口侧边距", "Viewport sides"], 12, 8, 28),
	select(appearance, "surface", ["窗体底色", "Dialog surface"], surface),
	select(appearance, "shadow", ["窗体阴影", "Dialog shadow"], elevation),
	select(appearance, "border", ["窗体边框色", "Dialog border"], line),
	select(appearance, "borderWidth", ["窗体边框宽度", "Dialog border width"], lineWidth),
	numeric(appearance, "lightDim", ["浅色遮罩浓度", "Light scrim"], 25, 0, 85, 1, "%"),
	numeric(appearance, "darkDim", ["深色遮罩浓度", "Dark scrim"], 40, 0, 85, 1, "%"),
	numeric(appearance, "blur", ["遮罩模糊", "Backdrop blur"], 0, 0, 24),
	numeric(header, "headerHeight", ["标题栏高度", "Header height"], 56, 40, 84),
	numeric(header, "headerGap", ["路径间距", "Breadcrumb gap"], 8, 2, 20),
	numeric(header, "headerEnd", ["标题栏尾部留白", "Header end inset"], 10, 4, 32),
	numeric(header, "toolGap", ["工具间距", "Header tool gap"], 0, 0, 16),
	numeric(header, "toolSize", ["工具按钮大小", "Header button size"], 32, 24, 36),
	numeric(header, "toolIcon", ["工具图标大小", "Tool icon size"], 16, 12, 20),
	select(header, "headerBg", ["标题栏底色", "Header surface"], surface),
	select(header, "headerColor", ["标题栏文字色", "Header label"], ink),
	select(header, "headerSize", ["标题栏字号", "Header type size"], typeScale),
	select(header, "workspaceBg", ["工作区标签底色", "Workspace chip"], surface),
	select(header, "workspaceColor", ["工作区标签文字色", "Workspace text"], ink),
	select(header, "workspaceRadius", ["工作区标签圆角", "Workspace radius"], radius),
	...typography(title, "title", ["标题", "Title"]),
	numeric(title, "titleHeight", ["标题最小高度", "Minimum title height"], 24, 20, 52),
	numeric(title, "editorTop", ["编辑区顶部留白", "Editor top inset"], 6, 0, 24),
	...typography(body, "description", ["描述", "Description"]),
	numeric(body, "descriptionTop", ["描述顶部留白", "Description top inset"], 6, 0, 24),
	numeric(body, "descriptionBottom", ["描述底部留白", "Description bottom inset"], 12, 0, 32),
	numeric(body, "descriptionMin", ["描述最小高度", "Minimum description height"], 44, 36, 208, 2),
	select(body, "placeholder", ["占位文字色", "Placeholder text"], ink),
	select(body, "errorColor", ["错误文字色", "Validation color"], focusTone),
	select(body, "focusColor", ["键盘聚焦色", "Focus color"], focusTone),
	numeric(chips, "optionsX", ["属性区水平留白", "Property row sides"], 12, 6, 32),
	numeric(chips, "optionsTop", ["属性区顶部留白", "Property row top"], 6, 0, 24),
	numeric(chips, "optionsBottom", ["属性区底部留白", "Property row bottom"], 8, 0, 24),
	select(chips, "optionsAlign", ["属性区对齐", "Property alignment"], justify),
	numeric(chips, "chipHeight", ["属性按钮高度", "Property height"], 24, 22, 40),
	numeric(chips, "chipGap", ["属性图文间距", "Property icon gap"], 6, 2, 16),
	numeric(chips, "chipStart", ["属性按钮起始留白", "Property start inset"], 6, 2, 18),
	numeric(chips, "chipEnd", ["属性按钮末尾留白", "Property end inset"], 8, 2, 18),
	numeric(chips, "chipIcon", ["属性图标大小", "Property icon size"], 14, 10, 18),
	select(chips, "chipSize", ["属性字号", "Property type size"], typeScale),
	select(chips, "chipColor", ["属性文字色", "Property text"], ink),
	select(chips, "chipBg", ["属性底色", "Property surface"], surface),
	select(chips, "chipHover", ["属性悬停与展开底色", "Hover and open fill"], surface),
	select(chips, "chipBorder", ["属性边框色", "Property border"], line),
	select(chips, "chipRadius", ["属性圆角", "Property radius"], radius),
	numeric(menu, "menuWidth", ["菜单宽度", "Menu width"], 204, 180, 340),
	numeric(menu, "menuHeight", ["选项区最大高度", "Menu list max height"], 192, 100, 360, 4),
	numeric(menu, "menuPadding", ["菜单内边距", "Menu padding"], 4, 2, 16),
	numeric(menu, "rowHeight", ["菜单行最小高度", "Minimum row height"], 32, 26, 52),
	numeric(menu, "rowGap", ["菜单图文间距", "Menu icon gap"], 8, 2, 18),
	select(menu, "rowRadius", ["菜单行圆角", "Option radius"], radius),
	select(menu, "rowSize", ["菜单行字号", "Menu type size"], typeScale),
	select(menu, "menuSurface", ["菜单底色", "Menu surface"], surface),
	hint(numeric(files, "filesHeight", ["附件区最大高度", "Attachment area limit"], 64, 36, 164, 2), [
		"用回形针添加本地文件即可试用。文件不会写入设计版本。",
		"Add local files with the paperclip. Files are never saved with a design.",
	]),
	numeric(files, "filesGap", ["附件间距", "Attachment gap"], 4, 2, 16),
	numeric(files, "fileHeight", ["附件高度", "Attachment height"], 24, 22, 40),
	numeric(files, "filePadding", ["附件水平留白", "File side padding"], 8, 2, 20),
	select(files, "fileBg", ["附件底色", "Attachment fill"], surface),
	select(files, "fileRadius", ["附件圆角", "Attachment radius"], radius),
	numeric(footer, "footerHeight", ["操作栏最小高度", "Minimum footer height"], 56, 42, 88),
	numeric(footer, "footerStart", ["操作栏起始留白", "Footer start inset"], 12, 4, 32),
	numeric(footer, "footerEnd", ["操作栏末尾留白", "Footer end inset"], 15, 4, 32),
	numeric(footer, "actionGap", ["开关与创建按钮间距", "Switch to button"], 12, 4, 24),
	numeric(footer, "switchGap", ["开关与文字间距", "Switch to label"], 6, 2, 16),
	select(footer, "footerBg", ["操作栏底色", "Footer surface"], surface),
	select(footer, "footerRule", ["操作栏分隔线", "Footer divider"], lineWidth),
	select(footer, "footerLine", ["操作栏分隔线颜色", "Footer divider color"], line),
	select(footer, "switchLabel", ["继续创建文字色", "Create more label"], ink),
	numeric(submit, "submitHeight", ["创建按钮高度", "Create button height"], 28, 24, 40),
	numeric(submit, "submitPadding", ["创建按钮水平留白", "Create button inset"], 10, 6, 22),
	select(submit, "submitBg", ["创建按钮底色", "Create button fill"], surface),
	select(submit, "submitHover", ["创建按钮悬停底色", "Create button hover"], surface),
	select(submit, "submitColor", ["创建按钮文字色", "Create button text"], ink),
	select(submit, "submitSize", ["创建按钮字号", "Create button type"], typeScale),
	select(submit, "submitWeight", ["创建按钮字重", "Create button weight"], weight),
	select(motion, "openDuration", ["开合时长", "Open and close"], duration),
	select(motion, "widthDuration", ["宽度变化时长", "Width transition"], duration),
	select(motion, "expandDuration", ["展开与收起时长", "Expansion duration"], duration),
	select(motion, "easing", ["展开与收起曲线", "Expansion easing"], easing),
];
export const composerDesign = designFields(composerFields);
export const composerVariable = (key: string) =>
	"--issue-composer-" + key.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
