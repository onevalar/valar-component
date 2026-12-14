import { NumberDisplay } from "@valar/react-ui/number-display";
import { Button } from "@valar/react-ui/button";
import { useState } from "react";
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const [value, set] = useState(999),
		[rolling, toggle] = useState(false),
		[count, update] = useState(0);
	return (
		<section className="grid gap-3 rounded-lg border p-4 text-sm">
			{chinese ? "项目" : "Projects"}
			<strong className="text-2xl">
				<NumberDisplay
					value={value}
					rolling={rolling}
					locale="en-US"
					onComplete={() => update((n) => n + 1)}
				/>
			</strong>
			<div className="flex gap-2" dir="ltr">
				<Button variant="secondary" onClick={() => set(value - 1)}>−1</Button>
				<Button variant="secondary" onClick={() => set(value + 1)}>+1</Button>
				<Button variant="outline" aria-pressed={rolling} onClick={() => toggle(!rolling)}>
					{rolling ? (chinese ? "滚动" : "Rolling") : chinese ? "即时" : "Instant"}
				</Button>
			</div>
			<small>
				{chinese ? "更新次数" : "Updates"}: {count}
			</small>
		</section>
	);
}
