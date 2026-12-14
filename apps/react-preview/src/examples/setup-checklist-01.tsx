import { Checkbox } from "@valar/react-ui/checkbox";
import { Progress } from "@valar/react-ui/progress";
import { useState } from "react";
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const [done, setDone] = useState([true, false, false]);
	const tasks = chinese
		? ["创建工作区", "邀请同事", "发布首个项目"]
		: ["Create workspace", "Invite teammates", "Publish first project"];
	const count = done.filter(Boolean).length;
	return (
		<section className="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground">
			<div className="flex justify-between gap-2">
				<strong>{chinese ? "工作区设置" : "Workspace setup"}</strong>
				<output>
					{count} / {tasks.length}
				</output>
			</div>
			<Progress
				aria-label={chinese ? "工作区设置" : "Workspace setup"}
				value={count}
				max={tasks.length}
			/>
			{tasks.map((task, i) => (
				<label key={task} className="flex items-center gap-2">
					<Checkbox
						checked={done[i]}
						onCheckedChange={(checked) =>
							setDone(done.map((x, j) => (i === j ? checked === true : x)))
						}
					/>
					<span className={done[i] ? "text-muted-foreground line-through" : ""}>{task}</span>
				</label>
			))}
		</section>
	);
}
