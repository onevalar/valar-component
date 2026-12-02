<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="Basic">
	<div class="flex flex-col gap-4">
		<Button onclick={() => (open = true)} variant="outline" class="w-fit"
			>{previewCopy("Open Menu", "打开菜单")}</Button
		>
		<Command.Dialog
			title={previewCopy("Command palette", "命令面板")}
			description={previewCopy("Search for a command to run", "搜索要执行的命令")}
			label={previewCopy("Commands", "命令")}
			bind:open
		>
			<Command.Input placeholder={previewCopy("Type a command or search...", "输入命令或搜索…")} />
			<Command.List aria-label={previewCopy("Suggestions", "建议")}>
				<Command.Empty>{previewCopy("No results found.", "未找到结果。")}</Command.Empty>
				<Command.Group value="suggestions" heading={previewCopy("Suggestions", "建议")}>
					<Command.Item value="Calendar" keywords={[previewCopy("Calendar", "日历")]}
						>{previewCopy("Calendar", "日历")}</Command.Item
					>
					<Command.Item
						value="Search Emoji"
						keywords={[previewCopy("Search Emoji", "搜索表情符号")]}
						>{previewCopy("Search Emoji", "搜索表情符号")}</Command.Item
					>
					<Command.Item value="Calculator" keywords={[previewCopy("Calculator", "计算器")]}
						>{previewCopy("Calculator", "计算器")}</Command.Item
					>
				</Command.Group>
			</Command.List>
		</Command.Dialog>
	</div>
</Example>
