import { Button } from "@valar/react-ui/button";
import { useState, useEffect } from "react";
export default function Example({ chinese: zh = false }: { chinese?: boolean }) {
	const [running, setRunning] = useState(true);
	const [step, setStep] = useState(0);
	useEffect(() => {
		if (!running) return;
		const id = window.setTimeout(() => {
			setStep((step + 1) % 3);
		}, 1800);
		return () => clearTimeout(id);
	}, [running, step]);
	return (
		<div className="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
			<div className="flex items-center gap-2">
				<span
					aria-hidden="true"
					className={
						running ? "size-2 rounded-full bg-primary motion-safe:animate-pulse" : "hidden"
					}
				></span>
				<span>
					{running
						? (zh
								? ["思考中…", "整理信息…", "检查结果…"]
								: ["Thinking…", "Organizing…", "Checking…"])[step]
						: zh
							? "已停止"
							: "Stopped"}
				</span>
			</div>
			<Button
				variant="outline"
				onClick={() => {
					setRunning(!running);
					setStep(0);
				}}
			>
				{running ? (zh ? "停止" : "Stop") : zh ? "重新开始" : "Restart"}
			</Button>
		</div>
	);
}
