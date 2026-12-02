<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { scrollParagraph } from "../overlay-copy.js";
</script>

<Example title="Scrollable Content">
	<Drawer.Root direction="right">
		<Drawer.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}
					>{previewCopy("Scrollable Content", "可滚动内容")}</Button
				>
			{/snippet}
		</Drawer.Trigger>
		<Drawer.Content>
			<Drawer.Header>
				<Drawer.Title>{previewCopy("Move Goal", "活动目标")}</Drawer.Title>
				<Drawer.Description
					>{previewCopy("Set your daily activity goal.", "设置每日活动目标。")}</Drawer.Description
				>
			</Drawer.Header>
			<div class="no-scrollbar overflow-y-auto px-4">
				{#each Array.from({ length: 10 }) as _, index (index)}
					<p class="mb-4 leading-normal">
						{scrollParagraph()}
					</p>
				{/each}
			</div>
			<Drawer.Footer>
				<Button>{previewCopy("Submit", "提交")}</Button>
				<Drawer.Close>
					{#snippet child({ props })}
						<Button variant="outline" {...props}>{previewCopy("Cancel", "取消")}</Button>
					{/snippet}
				</Drawer.Close>
			</Drawer.Footer>
		</Drawer.Content>
	</Drawer.Root>
</Example>
