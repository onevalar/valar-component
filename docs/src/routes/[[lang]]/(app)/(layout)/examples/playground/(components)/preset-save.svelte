<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { copy } from "../../copy.js";
</script>

<Dialog.Root>
	<Dialog.Trigger class={buttonVariants({ variant: "secondary" })}
		>{copy("Save", "保存")}</Dialog.Trigger
	>
	<Dialog.Content closeLabel={copy("Close", "关闭")} class="sm:max-w-[475px]">
		<Dialog.Header>
			<Dialog.Title>{copy("Save preset", "保存预设")}</Dialog.Title>
			<Dialog.Description>
				{copy(
					"This will save the current playground state as a preset which you can access later or share with others.",
					"将演练场的当前设置保存为预设，方便以后使用或与他人分享。"
				)}
			</Dialog.Description>
		</Dialog.Header>
		<div class="grid gap-4 py-4">
			<div class="grid gap-2">
				<Label for="name">{copy("Name", "名称")}</Label>
				<Input id="name" />
			</div>
			<div class="grid gap-2">
				<Label for="description">{copy("Description", "描述")}</Label>
				<Input id="description" />
			</div>
		</div>
		<Dialog.Footer>
			<Button type="submit">{copy("Save", "保存")}</Button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
