import { Rating } from "@valar/react-ui/rating";
import { Button } from "@valar/react-ui/button";
import { useState } from "react";
export default function Example({ chinese = false }: { chinese?: boolean }) {
	const [value, set] = useState(3),
		[saved, save] = useState("");
	return (
		<form
			className="grid gap-3 rounded-lg border p-4 text-sm"
			onReset={() => save("")}
			onSubmit={(e) => {
				e.preventDefault();
				save(String(new FormData(e.currentTarget).get("score")));
			}}
		>
			{chinese ? "反馈" : "Feedback"}
			<Rating label={chinese ? "评分" : "Rating"} name="score" value={value} onValueChange={set} />
			<div className="flex gap-2">
				<Button type="submit" variant="secondary">{chinese ? "保存" : "Save"}</Button>
				<Button type="reset" variant="outline">
					{chinese ? "重置" : "Reset"}
				</Button>
			</div>
			<output>{saved}</output>
			{chinese ? "只读" : "Read only"}
			<Rating name="previous" value={4} readOnly />
			{chinese ? "禁用" : "Disabled"}
			<Rating name="inactive" value={2} disabled />
		</form>
	);
}
