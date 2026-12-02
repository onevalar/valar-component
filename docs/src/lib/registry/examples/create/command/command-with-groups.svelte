<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="With Groups">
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
					<Command.Item value="Calendar" keywords={[previewCopy("Calendar", "日历")]}>
						<IconPlaceholder
							lucide="CalendarIcon"
							tabler="IconCalendar"
							hugeicons="CalendarIcon"
							phosphor="CalendarBlankIcon"
							remixicon="RiCalendarLine"
						/>
						<span>{previewCopy("Calendar", "日历")}</span>
					</Command.Item>
					<Command.Item
						value="Search Emoji"
						keywords={[previewCopy("Search Emoji", "搜索表情符号")]}
					>
						<IconPlaceholder
							lucide="SmileIcon"
							tabler="IconMoodSmile"
							hugeicons="SmileIcon"
							phosphor="SmileyIcon"
							remixicon="RiEmotionLine"
						/>
						<span>{previewCopy("Search Emoji", "搜索表情符号")}</span>
					</Command.Item>
					<Command.Item value="Calculator" keywords={[previewCopy("Calculator", "计算器")]}>
						<IconPlaceholder
							lucide="CalculatorIcon"
							tabler="IconCalculator"
							hugeicons="CalculatorIcon"
							phosphor="CalculatorIcon"
							remixicon="RiCalculatorLine"
						/>
						<span>{previewCopy("Calculator", "计算器")}</span>
					</Command.Item>
				</Command.Group>
				<Command.Separator />
				<Command.Group value="settings" heading={previewCopy("Settings", "设置")}>
					<Command.Item value="Profile ⌘P" keywords={[previewCopy("Profile", "个人资料")]}>
						<IconPlaceholder
							lucide="UserIcon"
							tabler="IconUser"
							hugeicons="UserIcon"
							phosphor="UserIcon"
							remixicon="RiUserLine"
						/>
						<span>{previewCopy("Profile", "个人资料")}</span>
						<Command.Shortcut>⌘P</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Billing ⌘B" keywords={[previewCopy("Billing", "账单")]}>
						<IconPlaceholder
							lucide="CreditCardIcon"
							tabler="IconCreditCard"
							hugeicons="CreditCardIcon"
							phosphor="CreditCardIcon"
							remixicon="RiBankCardLine"
						/>
						<span>{previewCopy("Billing", "账单")}</span>
						<Command.Shortcut>⌘B</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Settings ⌘S" keywords={[previewCopy("Settings", "设置")]}>
						<IconPlaceholder
							lucide="SettingsIcon"
							tabler="IconSettings"
							hugeicons="SettingsIcon"
							phosphor="GearIcon"
							remixicon="RiSettingsLine"
						/>
						<span>{previewCopy("Settings", "设置")}</span>
						<Command.Shortcut>⌘S</Command.Shortcut>
					</Command.Item>
				</Command.Group>
			</Command.List>
		</Command.Dialog>
	</div>
</Example>
