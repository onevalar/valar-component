import { Progress } from "@valar/react-ui/progress";
import { useState } from "react";
export default function DisplayExample({ chinese = false }: { chinese?: boolean }) {
	const zh = chinese;
	const [percent, setPercent] = useState(0);
	function update(el: HTMLElement) {
		const range = el.scrollHeight - el.clientHeight;
		setPercent(range ? Math.min(100, Math.max(0, Math.round((el.scrollTop * 100) / range))) : 0);
	}
	return (
		<section className="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
			<div>
				{zh ? "阅读进度" : "Reading progress"} · {percent}%
			</div>
			<Progress value={percent} aria-label={zh ? "阅读进度" : "Reading progress"} />
			<div
				role="region"
				aria-label={zh ? "更新记录" : "Changelog"}
				tabIndex={0}
				className="h-36 overflow-auto rounded-lg border px-3 outline-none focus-visible:border-ring"
				onScroll={(e) => update(e.currentTarget)}
			>
				{(zh
					? [
							"开放团队邀请",
							"加入草稿保存",
							"改进全文搜索",
							"新增深色主题",
							"修复导出日期",
							"支持离线编辑",
							"增加键盘快捷键",
							"同步成员权限",
						]
					: [
							"Team invitations",
							"Draft recovery",
							"Full text search",
							"Dark theme",
							"Export date fix",
							"Offline editing",
							"Keyboard shortcuts",
							"Member permissions",
						]
				).map((item) => (
					<div key={item} className="contents">
						<p className="border-b py-3">{item}</p>
					</div>
				))}
			</div>
		</section>
	);
}
