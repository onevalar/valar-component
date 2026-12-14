import { Button } from "@valar/react-ui/button";
import { useState } from "react";
export default function Example({ chinese: zh = false }: { chinese?: boolean }) {
	const [dark, setDark] = useState(false);
	return (
		<div className="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
			<div className={dark ? "dark" : "scheme-light [--background:Canvas] [--foreground:CanvasText]"}>
				<div className="flex flex-wrap items-center gap-3 rounded-lg border bg-background p-4 text-foreground">
					{dark ? (zh ? "深色" : "Dark") : zh ? "浅色" : "Light"}
					<Button
						aria-pressed={dark}
						variant="outline"
						onClick={() => {
							setDark(!dark);
						}}
					>
						{zh ? "深色模式" : "Dark mode"}
					</Button>
				</div>
			</div>
		</div>
	);
}
