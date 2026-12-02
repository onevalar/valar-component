<script lang="ts">
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { copy } from "../../copy.js";

	let open = $state(false);
	let showDeleteDialog = $state(false);
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "secondary" })}>
		<span class="sr-only">{copy("Actions", "操作")}</span>
		<EllipsisIcon />
	</DropdownMenu.Trigger>
	<DropdownMenu.Content align="end">
		<DropdownMenu.Item onSelect={() => (open = true)}
			>{copy("Content filter preferences", "内容过滤设置")}</DropdownMenu.Item
		>
		<DropdownMenu.Separator />
		<DropdownMenu.Item onSelect={() => (showDeleteDialog = true)} class="text-red-600">
			{copy("Delete preset", "删除预设")}
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
<Dialog.Root bind:open>
	<Dialog.Content closeLabel={copy("Close", "关闭")}>
		<Dialog.Header>
			<Dialog.Title>{copy("Content filter preferences", "内容过滤设置")}</Dialog.Title>
			<Dialog.Description>
				{copy(
					"The content filter flags text that may violate our content policy. It's powered by our moderation endpoint which is free to use to moderate your OpenAI API traffic. Learn more.",
					"内容过滤器会标记可能违反内容政策的文本。你可以免费使用审核接口检查发送到 OpenAI API 的内容。"
				)}
			</Dialog.Description>
		</Dialog.Header>
		<div class="py-6">
			<h4 class="text-sm text-muted-foreground">{copy("Playground Warnings", "演练场警告")}</h4>
			<div class="flex items-start justify-between space-x-4 pt-3">
				<Switch name="show" id="show" checked />
				<Label class="grid gap-1 font-normal" for="show">
					<span class="font-semibold">
						{copy("Show a warning when content is flagged", "内容被标记时显示警告")}
					</span>
					<span class="text-sm text-muted-foreground">
						{copy(
							"A warning will be shown when sexual, hateful, violent or self-harm content is detected.",
							"检测到色情、仇恨、暴力或自残内容时将显示警告。"
						)}
					</span>
				</Label>
			</div>
		</div>
		<Dialog.Footer>
			<Button variant="secondary" onclick={() => (open = false)}>{copy("Close", "关闭")}</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
<AlertDialog.Root bind:open={showDeleteDialog}>
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title
				>{copy("Are you sure absolutely sure?", "确定要删除此预设吗？")}</AlertDialog.Title
			>
			<AlertDialog.Description>
				{copy(
					"This action cannot be undone. This preset will no longer be accessible by you or others you've shared it with.",
					"此操作无法撤销。删除后，你和收到分享的人都将无法再访问此预设。"
				)}
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel>{copy("Cancel", "取消")}</AlertDialog.Cancel>
			<Button
				variant="destructive"
				onclick={() => {
					showDeleteDialog = false;
				}}
			>
				{copy("Delete", "删除")}
			</Button>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
