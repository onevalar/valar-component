<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Form" class="w-full items-center justify-center">
	<Dialog.Root>
		<form>
			<Dialog.Trigger>
				{#snippet child({ props })}
					<Button variant="outline" {...props}>{previewCopy("Edit Profile", "编辑个人资料")}</Button
					>
				{/snippet}
			</Dialog.Trigger>
			<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
				<Dialog.Header>
					<Dialog.Title>{previewCopy("Edit profile", "编辑个人资料")}</Dialog.Title>
					<Dialog.Description>
						{previewCopy(
							"Make changes to your profile here. Click save when you're done. Your profile will be updated immediately.",
							"在此修改个人资料。修改完毕后点击保存，资料会立即更新。"
						)}
					</Dialog.Description>
				</Dialog.Header>
				<Field.Group>
					<Field.Field>
						<Field.Label for="name-1">{previewCopy("Name", "姓名")}</Field.Label>
						<Input id="name-1" name="name" value="Pedro Duarte" />
					</Field.Field>
					<Field.Field>
						<Field.Label for="username-1">{previewCopy("Username", "用户名")}</Field.Label>
						<Input id="username-1" name="username" value="@peduarte" />
					</Field.Field>
				</Field.Group>
				<Dialog.Footer>
					<Dialog.Close>
						{#snippet child({ props })}
							<Button variant="outline" {...props}>{previewCopy("Cancel", "取消")}</Button>
						{/snippet}
					</Dialog.Close>
					<Button type="submit">{previewCopy("Save changes", "保存更改")}</Button>
				</Dialog.Footer>
			</Dialog.Content>
		</form>
	</Dialog.Root>
</Example>
