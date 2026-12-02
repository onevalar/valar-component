<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { scrollParagraph, sideLabel } from "../overlay-copy.js";

	const DRAWER_SIDES = ["top", "right", "bottom", "left"] as const;
</script>

<Example title="Sides">
	<div class="flex flex-wrap gap-2">
		{#each DRAWER_SIDES as side (side)}
			<Drawer.Root direction={side === "bottom" ? undefined : (side as "top" | "right" | "left")}>
				<Drawer.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="capitalize" {...props}>{sideLabel(side)}</Button>
					{/snippet}
				</Drawer.Trigger>
				<Drawer.Content
					class="data-[vaul-drawer-direction=bottom]:max-h-[50vh] data-[vaul-drawer-direction=top]:max-h-[50vh]"
				>
					<Drawer.Header>
						<Drawer.Title>{previewCopy("Move Goal", "活动目标")}</Drawer.Title>
						<Drawer.Description
							>{previewCopy(
								"Set your daily activity goal.",
								"设置每日活动目标。"
							)}</Drawer.Description
						>
					</Drawer.Header>
					<div class="no-scrollbar overflow-y-auto px-4">
						{#each Array.from({ length: 10 }) as _, i (i)}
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
		{/each}
	</div>
</Example>
