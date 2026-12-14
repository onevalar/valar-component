import { FileTree } from "@valar/react-ui/file-tree";
import { useState } from "react";
export default function Example({ chinese }: { chinese?: boolean }) {
	const [result, setResult] = useState("");
	return (
		<div className="w-full max-w-sm text-sm">
			<FileTree
				locale={chinese ? "zh" : "en"}
				selectionMode="multiple"
				items={[
					{
						id: "src",
						label: "src",
						children: [
							{
								id: "ui",
								label: "ui",
								children: [
									{ id: "a", label: "Button.tsx" },
									{ id: "b", label: "Locked.ts", disabled: true },
									{ id: "c", label: "Input.tsx" },
								],
							},
						],
					},
					{ id: "readme", label: "README.md" },
				]}
				onSelectChange={(value) => setResult(value.join(", "))}
			/>
			<output>{result}</output>
		</div>
	);
}
