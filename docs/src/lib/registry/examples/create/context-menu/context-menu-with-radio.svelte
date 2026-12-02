<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let user = $state("pedro");
	let theme = $state("light");
</script>

<Example title="With Radio Group">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
		>
			{previewCopy("Right click here", "在此处点击右键")}
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Group>
				<ContextMenu.Label>{previewCopy("People", "用户")}</ContextMenu.Label>
				<ContextMenu.RadioGroup bind:value={user}>
					<ContextMenu.RadioItem value="pedro">Pedro Duarte</ContextMenu.RadioItem>
					<ContextMenu.RadioItem value="colm">Colm Tuite</ContextMenu.RadioItem>
				</ContextMenu.RadioGroup>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Label>{previewCopy("Theme", "主题")}</ContextMenu.Label>
				<ContextMenu.RadioGroup bind:value={theme}>
					<ContextMenu.RadioItem value="light">{previewCopy("Light", "浅色")}</ContextMenu.RadioItem
					>
					<ContextMenu.RadioItem value="dark">{previewCopy("Dark", "深色")}</ContextMenu.RadioItem>
					<ContextMenu.RadioItem value="system"
						>{previewCopy("System", "跟随系统")}</ContextMenu.RadioItem
					>
				</ContextMenu.RadioGroup>
			</ContextMenu.Group>
		</ContextMenu.Content>
	</ContextMenu.Root>
</Example>
