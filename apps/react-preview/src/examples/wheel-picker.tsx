import { WheelPicker } from "@valar/react-ui/wheel-picker";
import { useState } from "react";
const options = Array.from({ length: 13 }, (_, i) => ({
	label: `${String(i + 7).padStart(2, "0")}:00`,
	value: String(i + 7),
	disabled: [0, 4, 12].includes(i),
}));
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const [value, setValue] = useState("12"),
		[count, setCount] = useState(0);
	return (
		<dialog
			open
			aria-label={chinese ? "时间设置" : "Schedule"}
			className="relative mx-auto my-4 h-72 w-full max-w-xs overflow-auto rounded-lg border bg-background p-4 text-sm text-foreground shadow-sm"
		>
			<h2 className="mb-3 font-medium">{chinese ? "提醒时间" : "Reminder time"}</h2>
			<WheelPicker
				label={chinese ? "小时" : "Hour"}
				name="hour"
				options={options}
				value={value}
				onValueCommit={(v) => {
					setValue(v);
					setCount((n) => n + 1);
				}}
			/>
			<output className="mt-3 block">
				{value}:00 · {chinese ? "确认次数" : "Changes"}: {count}
			</output>
			<p className="mt-6 text-muted-foreground">
				{chinese
					? "灰色时段不可选。用 Home 和 End 跳到首尾。"
					: "Dimmed times are unavailable. Use Home and End to jump to the first or last available time."}
			</p>
		</dialog>
	);
}
