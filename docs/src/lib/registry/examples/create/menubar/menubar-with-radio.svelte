<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let user = $state("benoit");
	let theme = $state("system");
</script>

<Example title="With Radio">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Profiles", "个人资料")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.RadioGroup bind:value={user}>
					<Menubar.RadioItem value="andy">Andy</Menubar.RadioItem>
					<Menubar.RadioItem value="benoit">Benoit</Menubar.RadioItem>
					<Menubar.RadioItem value="luis">Luis</Menubar.RadioItem>
				</Menubar.RadioGroup>
				<Menubar.Separator />
				<Menubar.Item inset>{previewCopy("Edit...", "编辑…")}</Menubar.Item>
				<Menubar.Item inset>{previewCopy("Add Profile...", "添加个人资料…")}</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Theme", "主题")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.RadioGroup bind:value={theme}>
					<Menubar.RadioItem value="light">{previewCopy("Light", "浅色")}</Menubar.RadioItem>
					<Menubar.RadioItem value="dark">{previewCopy("Dark", "深色")}</Menubar.RadioItem>
					<Menubar.RadioItem value="system">{previewCopy("System", "跟随系统")}</Menubar.RadioItem>
				</Menubar.RadioGroup>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
