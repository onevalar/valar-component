import { Button } from "@valar/react-ui/button";
import { Checkbox } from "@valar/react-ui/checkbox";
import { useState } from "react";
export default function Example({ chinese: zh = false }: { chinese?: boolean }) {
	const [more, setMore] = useState(false);
	const [selected, setSelected] = useState([true, false, false, false]);
	return (
		<div className="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
			<strong>
				{zh ? "通知" : "Notifications"} · {selected.filter(Boolean).length}/4
			</strong>
			{(zh
				? ["提及", "回复", "项目更新", "每周摘要"]
				: ["Mentions", "Replies", "Project updates", "Weekly digest"]
			)
				.slice(0, more ? 4 : 2)
				.map((item, j) => (
					<label className="flex items-center gap-2" key={j}>
						<Checkbox
							checked={selected[j]}
							onCheckedChange={(value) =>
								setSelected(selected.map((x, k) => (k === j ? value === true : x)))
							}
						/>
						{item}
					</label>
				))}
			<Button
				aria-expanded={more}
				variant="ghost"
				onClick={() => {
					setMore(!more);
				}}
			>
				{more ? (zh ? "收起" : "Show less") : zh ? "展开全部" : "Show all"}
			</Button>
		</div>
	);
}
