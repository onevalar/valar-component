import { ContributionGraph } from "@valar/react-ui/contribution-graph";
import { useState } from "react";
export default function Example({ chinese }: { chinese?: boolean }) {
	const [result, setResult] = useState("");
	return (
		<div className="w-full max-w-sm text-sm">
			<ContributionGraph
				locale={chinese ? "zh" : "en"}
				data={[
					{ date: "2024-02-28", count: 3, level: 2 },
					{ date: "2024-03-31", count: 8, level: 4 },
				]}
				onSelect={(value) => setResult(value.date)}
			/>
			<output>{result}</output>
		</div>
	);
}
