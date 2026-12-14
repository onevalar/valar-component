import { Button } from "@valar/react-ui/button";
import { useState, useEffect } from "react";
export default function DisplayExample({ chinese = false }: { chinese?: boolean }) {
	const zh = chinese;
	const [hour12, setHour12] = useState(false);
	const [now, setNow] = useState(0);
	const zones = ["Asia/Shanghai", "Europe/London", "America/New_York"];
	const tick = () => {
		setNow(Date.now());
	};
	useEffect(() => {
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, []);
	function time(date: number, timeZone: string, hour12: boolean) {
		return date
			? new Intl.DateTimeFormat(zh ? "zh-CN" : "en-US", {
					timeZone,
					hour12,
					timeStyle: "medium",
					dateStyle: "short",
				}).format(date)
			: "…";
	}
	return (
		<section className="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
			{zones.map((item) => (
				<div key={item} className="contents">
					<div className="flex flex-wrap justify-between gap-2 border-b pb-2">
						<span>
							{zh
								? ["上海", "伦敦", "纽约"][zones.indexOf(item)]
								: item.split("/")[1].replace("_", " ")}
						</span>
						<span className="tabular-nums">{time(now, item, hour12)}</span>
					</div>
				</div>
			))}
			<Button
				variant="outline"
				aria-pressed={hour12}
				onClick={() => {
					setHour12(!hour12);
				}}
			>
				{zh ? "12 小时制" : "12-hour clock"}
			</Button>
		</section>
	);
}
