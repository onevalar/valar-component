<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Line With Content">
	<Tabs.Root value="account">
		<Tabs.List variant="line">
			<Tabs.Trigger value="account">{previewCopy("Account", "账户")}</Tabs.Trigger>
			<Tabs.Trigger value="password">{previewCopy("Password", "密码")}</Tabs.Trigger>
			<Tabs.Trigger value="notifications">{previewCopy("Notifications", "通知")}</Tabs.Trigger>
		</Tabs.List>
		<div class="border style-valar:rounded-lg style-valar:p-4">
			<Tabs.Content value="account">
				{previewCopy(
					"Manage your account preferences and profile information.",
					"管理账户偏好和个人资料。"
				)}
			</Tabs.Content>
			<Tabs.Content value="password">
				{previewCopy(
					"Update your password to keep your account secure.",
					"更新密码，保护账户安全。"
				)}
			</Tabs.Content>
			<Tabs.Content value="notifications">
				{previewCopy(
					"Configure how you receive notifications and alerts.",
					"设置通知与提醒的接收方式。"
				)}
			</Tabs.Content>
		</div>
	</Tabs.Root>
</Example>
