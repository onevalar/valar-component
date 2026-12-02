import { previewCopy } from "./copy.js";

const sides = { top: "上方", right: "右侧", bottom: "下方", left: "左侧" };

export function sideLabel(side: keyof typeof sides) {
	return previewCopy(side, sides[side]);
}

/** Keep enough sample text for the dialog, drawer and sheet to actually scroll. */
export function scrollParagraph() {
	return previewCopy(
		"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
		"这是一段用来演示滚动效果的示例文字。有些内容无法在一屏内读完，例如详细的个人资料、较长的活动记录或分为多个步骤的操作说明。请向下滚动，查看接下来的段落；也可以向上滚动，回到刚才阅读的位置。在较窄的屏幕上，同一段文字会分成更多行。试着调整窗口大小，再观察每一行能容纳多少文字，以及下方的操作按钮出现在哪里。"
	);
}
