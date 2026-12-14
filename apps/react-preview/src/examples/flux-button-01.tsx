import { Button } from "@valar/react-ui/button";
import { useState, useEffect } from "react";
export default function Example({ chinese: zh = false }: { chinese?: boolean }) {
	const [step, setStep] = useState(0);
	useEffect(() => {
		if (step === 0) return;
		const id = window.setTimeout(() => {
			setStep(step === 1 ? 2 : 0);
		}, 900);
		return () => clearTimeout(id);
	}, [step]);
	return (
		<div className="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
			<div aria-live="polite">
				<Button
					aria-disabled={step !== 0}
					className={"min-w-24"}
					onClick={() => {
						if (step === 0) {
							setStep(1);
						}
					}}
				>
					{step === 0
						? zh
							? "保存"
							: "Save"
						: step === 1
							? zh
								? "保存中…"
								: "Saving…"
							: zh
								? "已保存"
								: "Saved"}
				</Button>
			</div>
		</div>
	);
}
