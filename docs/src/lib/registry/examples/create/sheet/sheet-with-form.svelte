<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Form">
	<Sheet.Root>
		<Sheet.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Open", "打开")}</Button>
			{/snippet}
		</Sheet.Trigger>
		<Sheet.Content closeLabel={previewCopy("Close", "关闭")}>
			<Sheet.Header>
				<Sheet.Title>{previewCopy("Edit profile", "编辑个人资料")}</Sheet.Title>
				<Sheet.Description>
					{previewCopy(
						"Make changes to your profile here. Click save when you're done.",
						"在此修改个人资料，修改完毕后点击保存。"
					)}
				</Sheet.Description>
			</Sheet.Header>
			<div class="style-valar:px-4">
				<Field.Group>
					<Field.Field>
						<Field.Label for="sheet-demo-name">{previewCopy("Name", "姓名")}</Field.Label>
						<Input id="sheet-demo-name" value="Pedro Duarte" />
					</Field.Field>
					<Field.Field>
						<Field.Label for="sheet-demo-username">{previewCopy("Username", "用户名")}</Field.Label>
						<Input id="sheet-demo-username" value="@peduarte" />
					</Field.Field>
				</Field.Group>
			</div>
			<Sheet.Footer>
				<Button type="submit">{previewCopy("Save changes", "保存更改")}</Button>
				<Sheet.Close>
					{#snippet child({ props })}
						<Button variant="outline" {...props}>{previewCopy("Close", "关闭")}</Button>
					{/snippet}
				</Sheet.Close>
			</Sheet.Footer>
		</Sheet.Content>
	</Sheet.Root>
</Example>
