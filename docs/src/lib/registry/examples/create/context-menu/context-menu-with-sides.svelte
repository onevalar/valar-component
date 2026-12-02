<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Sides">
	<div class="grid grid-cols-2 gap-6">
		<ContextMenu.Root>
			<ContextMenu.Trigger
				class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
			>
				{previewCopy("Right click (top)", "右键点击（上方展开）")}
			</ContextMenu.Trigger>
			<ContextMenu.Content side="top">
				<ContextMenu.Group>
					<ContextMenu.Item>{previewCopy("Back", "后退")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Forward", "前进")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Reload", "重新加载")}</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.Content>
		</ContextMenu.Root>
		<ContextMenu.Root>
			<ContextMenu.Trigger
				class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
			>
				{previewCopy("Right click (right)", "右键点击（右侧展开）")}
			</ContextMenu.Trigger>
			<ContextMenu.Content side="right">
				<ContextMenu.Group>
					<ContextMenu.Item>{previewCopy("Back", "后退")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Forward", "前进")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Reload", "重新加载")}</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.Content>
		</ContextMenu.Root>
		<ContextMenu.Root>
			<ContextMenu.Trigger
				class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
			>
				{previewCopy("Right click (bottom)", "右键点击（下方展开）")}
			</ContextMenu.Trigger>
			<ContextMenu.Content side="bottom">
				<ContextMenu.Group>
					<ContextMenu.Item>{previewCopy("Back", "后退")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Forward", "前进")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Reload", "重新加载")}</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.Content>
		</ContextMenu.Root>
		<ContextMenu.Root>
			<ContextMenu.Trigger
				class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
			>
				{previewCopy("Right click (left)", "右键点击（左侧展开）")}
			</ContextMenu.Trigger>
			<ContextMenu.Content side="left">
				<ContextMenu.Group>
					<ContextMenu.Item>{previewCopy("Back", "后退")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Forward", "前进")}</ContextMenu.Item>
					<ContextMenu.Item>{previewCopy("Reload", "重新加载")}</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.Content>
		</ContextMenu.Root>
	</div>
</Example>
