<script lang="ts">
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { scrollParagraph, sideLabel } from "../overlay-copy.js";
</script>

<Example title="Sides">
	<div class="flex flex-wrap gap-2">
		{#each ["top", "right", "bottom", "left"] as const as side (side)}
			<Sheet.Root>
				<Sheet.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="capitalize" {...props}>
							{sideLabel(side)}
						</Button>
					{/snippet}
				</Sheet.Trigger>
				<Sheet.Content
					closeLabel={previewCopy("Close", "关闭")}
					{side}
					class="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]"
				>
					<Sheet.Header>
						<Sheet.Title>{previewCopy("Edit profile", "编辑个人资料")}</Sheet.Title>
						<Sheet.Description>
							{previewCopy(
								"Make changes to your profile here. Click save when you're done.",
								"在此修改个人资料，修改完毕后点击保存。"
							)}
						</Sheet.Description>
					</Sheet.Header>
					<div class="no-scrollbar overflow-y-auto style-valar:px-4">
						{#each Array.from({ length: 10 }) as _, index (index)}
							<p class="mb-4 leading-normal">
								{scrollParagraph()}
							</p>
						{/each}
					</div>
					<Sheet.Footer>
						<Button type="submit">{previewCopy("Save changes", "保存更改")}</Button>
						<Sheet.Close>
							{#snippet child({ props })}
								<Button variant="outline" {...props}>{previewCopy("Cancel", "取消")}</Button>
							{/snippet}
						</Sheet.Close>
					</Sheet.Footer>
				</Sheet.Content>
			</Sheet.Root>
		{/each}
	</div>
</Example>
