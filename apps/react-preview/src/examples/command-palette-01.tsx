import { Button } from "@valar/react-ui/button";
import {
	CommandDialog,
	CommandInput,
	CommandList,
	CommandEmpty,
	CommandItem,
} from "@valar/react-ui/command";
import { useState } from "react";
export default function Example({ chinese: zh = false }: { chinese?: boolean }) {
	const [open, setOpen] = useState(false);
	const [last, setLast] = useState("");
	return (
		<div className="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
			<CommandDialog
				title={zh ? "搜索命令" : "Search commands"}
				description={zh ? "搜索命令" : "Search commands"}
				open={open}
				onOpenChange={setOpen}
				trigger={<Button>{zh ? "搜索命令" : "Search commands"}</Button>}
			>
				<CommandInput
					placeholder={zh ? "搜索命令" : "Search commands"}
					aria-label={zh ? "搜索命令" : "Search commands"}
				/>
				<CommandList>
					<CommandEmpty>{zh ? "无匹配命令" : "No commands found"}</CommandEmpty>
					{(zh ? ["收件箱", "项目", "设置"] : ["Inbox", "Projects", "Settings"]).map((item) => (
						<CommandItem
							key={item}
							value={item}
							onSelect={() => {
								setLast(item);
								setOpen(false);
							}}
						>
							{item}
						</CommandItem>
					))}
				</CommandList>
			</CommandDialog>
			<output>{last}</output>
		</div>
	);
}
