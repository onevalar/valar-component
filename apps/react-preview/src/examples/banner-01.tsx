import { Button } from "@valar/react-ui/button";
import { useState } from "react";
export default function DisplayExample({ chinese = false }: { chinese?: boolean }) {
	const zh = chinese;
	const [open, setOpen] = useState(true);
	const [details, setDetails] = useState(false);
	return (
		<section className="mx-auto grid w-full max-w-md min-w-0 gap-3 p-3 text-sm">
			<div className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted p-3">
				{open && (
					<>
						<strong className="grow">{zh ? "离线编辑已上线" : "Offline editing is here"}</strong>
						<Button
							size="sm"
							variant="outline"
							aria-expanded={details}
							onClick={() => {
								setDetails(!details);
							}}
						>
							{zh ? "详情" : "Details"}
						</Button>
					</>
				)}
				<Button
					size="sm"
					variant="ghost"
					onClick={() => {
						setOpen(!open);
						setDetails(false);
					}}
				>
					{open ? (zh ? "关闭" : "Dismiss") : zh ? "恢复公告" : "Restore announcement"}
				</Button>
				{open && details && (
					<>
						<p className="w-full">
							{zh ? "重新联网后自动同步草稿。" : "Drafts sync when you reconnect."}
						</p>
					</>
				)}
			</div>
		</section>
	);
}
