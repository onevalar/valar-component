<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Account Access", "账户访问")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Update your credentials or re-authenticate.",
				"更新登录凭据或重新验证身份。"
			)}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<Field.Group>
			<Field.Field>
				<Field.Label for="email-address">{previewCopy("Email Address", "电子邮箱")}</Field.Label>
				<Input id="email-address" type="email" value="artist@studio.inc" />
			</Field.Field>
			<Field.Field>
				<div class="flex items-center justify-between">
					<Field.Label for="current-password"
						>{previewCopy("Current Password", "当前密码")}</Field.Label
					>
					<a
						href="#/"
						class="text-xs font-medium tracking-wider text-muted-foreground uppercase hover:text-foreground"
					>
						{previewCopy("Forgot?", "忘记密码？")}
					</a>
				</div>
				<Input id="current-password" type="password" value="password123" />
			</Field.Field>
		</Field.Group>
	</Card.Content>
	<Card.Footer class="flex-col gap-4">
		<Button class="w-full">
			<IconPlaceholder
				lucide="LockKeyholeIcon"
				tabler="IconLock"
				hugeicons="SquareLock02Icon"
				phosphor="LockKeyIcon"
				remixicon="RiLockLine"
			/>
			{previewCopy("Update Security", "更新安全设置")}
		</Button>
		<Item.Root variant="muted">
			{#snippet child({ props })}
				<a href="#/" {...props}>
					<Item.Media variant="icon">
						<IconPlaceholder
							lucide="AlertCircleIcon"
							tabler="IconAlertCircle"
							hugeicons="AlertCircleIcon"
							phosphor="WarningCircleIcon"
							remixicon="RiErrorWarningLine"
							class="text-destructive"
						/>
					</Item.Media>
					<Item.Content>
						<Item.Title>{previewCopy("Danger Zone", "危险操作")}</Item.Title>
						<Item.Description class="line-clamp-1">
							{previewCopy("Archive account and remove catalog", "归档账户并移除作品目录")}
						</Item.Description>
					</Item.Content>
					<IconPlaceholder
						lucide="ArrowRightIcon"
						tabler="IconArrowRight"
						hugeicons="ArrowRight01Icon"
						phosphor="ArrowRightIcon"
						remixicon="RiArrowRightLine"
						class="size-4"
					/>
				</a>
			{/snippet}
		</Item.Root>
	</Card.Footer>
</Card.Root>
