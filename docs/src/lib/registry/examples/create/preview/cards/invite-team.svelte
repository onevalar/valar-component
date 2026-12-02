<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";

	const roles = [
		{
			value: "admin",
			get label() {
				return previewCopy("Admin", "管理员");
			},
		},
		{
			value: "editor",
			get label() {
				return previewCopy("Editor", "编辑者");
			},
		},
		{
			value: "viewer",
			get label() {
				return previewCopy("Viewer", "查看者");
			},
		},
	];

	let role1 = $state("editor");
	let role2 = $state("viewer");
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Invite Team", "邀请团队成员")}</Card.Title>
		<Card.Description
			>{previewCopy("Add members to your workspace", "向工作区添加成员")}</Card.Description
		>
	</Card.Header>
	<Card.Content class="flex flex-col gap-4">
		<div class="flex flex-col gap-3">
			<div class="flex items-center gap-2">
				<InputGroup.Root class="flex-1">
					<InputGroup.Input value="alex@example.com" readonly />
				</InputGroup.Root>
				<Select.Root type="single" bind:value={role1}>
					<Select.Trigger class="w-24">
						{roles.find((role) => role.value === role1)?.label}
					</Select.Trigger>
					<Select.Content>
						{#each roles as role (role.value)}
							<Select.Item value={role.value}>{role.label}</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
			</div>
			<div class="flex items-center gap-2">
				<InputGroup.Root class="flex-1">
					<InputGroup.Input value="sam@example.com" readonly />
				</InputGroup.Root>
				<Select.Root type="single" bind:value={role2}>
					<Select.Trigger class="w-24">
						{roles.find((role) => role.value === role2)?.label}
					</Select.Trigger>
					<Select.Content>
						{#each roles as role (role.value)}
							<Select.Item value={role.value}>{role.label}</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
			</div>
		</div>
		<Button variant="outline">
			<IconPlaceholder
				lucide="PlusIcon"
				tabler="IconPlus"
				hugeicons="PlusSignIcon"
				phosphor="PlusIcon"
				remixicon="RiAddLine"
				data-icon="inline-start"
			/>
			{previewCopy("Add another", "再添加一位")}
		</Button>
		<Separator />
		<Field.Field>
			<Field.Label for="invite-link"
				>{previewCopy("Or share invite link", "或分享邀请链接")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Input id="invite-link" value="https://app.co/invite/x8f2k" readonly />
				<InputGroup.Addon align="inline-end">
					<InputGroup.Button size="icon-xs" aria-label={previewCopy("Copy link", "复制链接")}>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="Copy01Icon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
					</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
	</Card.Content>
	<Card.Footer>
		<Button class="w-full">{previewCopy("Send Invites", "发送邀请")}</Button>
	</Card.Footer>
</Card.Root>
