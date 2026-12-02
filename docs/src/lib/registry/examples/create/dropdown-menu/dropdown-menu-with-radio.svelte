<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let position = $state("bottom");
</script>

<Example title="With Radio Group">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Radio Group", "单选组")}</Button
				>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Group>
				<DropdownMenu.Label>{previewCopy("Panel Position", "面板位置")}</DropdownMenu.Label>
				<DropdownMenu.RadioGroup bind:value={position}>
					<DropdownMenu.RadioItem value="top">
						<IconPlaceholder
							lucide="ArrowUpIcon"
							tabler="IconArrowUp"
							hugeicons="ArrowUp01Icon"
							phosphor="ArrowUpIcon"
							remixicon="RiArrowUpLine"
						/>
						{previewCopy("Top", "顶部")}
					</DropdownMenu.RadioItem>
					<DropdownMenu.RadioItem value="bottom">
						<IconPlaceholder
							lucide="ArrowDownIcon"
							tabler="IconArrowDown"
							hugeicons="ArrowDown01Icon"
							phosphor="ArrowDownIcon"
							remixicon="RiArrowDownLine"
						/>
						{previewCopy("Bottom", "底部")}
					</DropdownMenu.RadioItem>
					<DropdownMenu.RadioItem value="right" disabled>
						<IconPlaceholder
							lucide="ArrowRightIcon"
							tabler="IconArrowRight"
							hugeicons="ArrowRight01Icon"
							phosphor="ArrowRightIcon"
							remixicon="RiArrowRightLine"
						/>
						{previewCopy("Right", "右侧")}
					</DropdownMenu.RadioItem>
				</DropdownMenu.RadioGroup>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
