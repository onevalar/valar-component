<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let open = $state(false);
	let last = $state("");
</script>

<div class="grid w-full max-w-xs min-w-0 justify-items-start gap-3 p-3 text-sm">
	<Command.Dialog
		title={zh ? "搜索命令" : "Search commands"}
		description={zh ? "搜索命令" : "Search commands"}
		bind:open
		>{#snippet trigger({ props })}<Button {...props}>{zh ? "搜索命令" : "Search commands"}</Button
			>{/snippet}<Command.Input
			placeholder={zh ? "搜索命令" : "Search commands"}
			aria-label={zh ? "搜索命令" : "Search commands"}
		/><Command.List
			><Command.Empty>{zh ? "无匹配命令" : "No commands found"}</Command.Empty
			>{#each zh ? ["收件箱", "项目", "设置"] : ["Inbox", "Projects", "Settings"] as item}<Command.Item
					value={item}
					onSelect={() => {
						last = item;
						open = false;
					}}>{item}</Command.Item
				>{/each}</Command.List
		></Command.Dialog
	><output>{last}</output>
</div>
