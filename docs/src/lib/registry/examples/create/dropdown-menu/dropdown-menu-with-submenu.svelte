<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Submenu">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}>{previewCopy("Open", "打开")}</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Group>
				<DropdownMenu.Item>{previewCopy("Team", "团队")}</DropdownMenu.Item>
				<DropdownMenu.Sub>
					<DropdownMenu.SubTrigger
						>{previewCopy("Invite users", "邀请用户")}</DropdownMenu.SubTrigger
					>
					<DropdownMenu.Portal>
						<DropdownMenu.SubContent>
							<DropdownMenu.Item>{previewCopy("Email", "电子邮件")}</DropdownMenu.Item>
							<DropdownMenu.Item>{previewCopy("Message", "消息")}</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item>{previewCopy("More...", "更多…")}</DropdownMenu.Item>
						</DropdownMenu.SubContent>
					</DropdownMenu.Portal>
				</DropdownMenu.Sub>
				<DropdownMenu.Item>
					{previewCopy("New Team", "新建团队")}
					<DropdownMenu.Shortcut>⌘+T</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
