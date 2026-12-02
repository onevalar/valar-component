<script lang="ts">
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Input Group">
	<div class="flex flex-col gap-4">
		<InputGroup.Root>
			<InputGroup.Input placeholder={previewCopy("Type to search...", "输入关键词搜索…")} />
			<InputGroup.Addon align="inline-start" class="text-muted-foreground">
				<IconPlaceholder
					lucide="SearchIcon"
					tabler="IconSearch"
					hugeicons="Search01Icon"
					phosphor="MagnifyingGlassIcon"
					remixicon="RiSearchLine"
				/>
			</InputGroup.Addon>
		</InputGroup.Root>
	</div>
</Example>
