<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import MoreHorizontalIcon from "@lucide/svelte/icons/more-horizontal";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		moreText = "More",
		settings = "Settings",
		copyPath = "Copy path",
		changelog = "Changelog",
		blogPosts = "Blog Posts",
		openLocation = "Open location",
		documentation = "Documentation",
		enterFileName = "Enter file name",
		enterSearchQuery = "Enter search query",
		searchIn = "Search In...",
	} = $props();
</script>

<div class="grid w-full max-w-sm gap-4">
	<InputGroup.Root>
		<InputGroup.Input placeholder={enterFileName} />
		<InputGroup.Addon align="inline-end">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button {...props} variant="ghost" aria-label={moreText} size="icon-xs">
							<MoreHorizontalIcon />
						</InputGroup.Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" sideOffset={8} alignOffset={-4}>
					<DropdownMenu.Group>
						<DropdownMenu.Item>{settings}</DropdownMenu.Item>
						<DropdownMenu.Item>{copyPath}</DropdownMenu.Item>
						<DropdownMenu.Item>{openLocation}</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input placeholder={enterSearchQuery} />
		<InputGroup.Addon align="inline-end">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button {...props} variant="ghost" class="!pe-1.5 text-xs">
							{searchIn}
							<ChevronDownIcon class="size-3" />
						</InputGroup.Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" sideOffset={8} alignOffset={-4}>
					<DropdownMenu.Group>
						<DropdownMenu.Item>{documentation}</DropdownMenu.Item>
						<DropdownMenu.Item>{blogPosts}</DropdownMenu.Item>
						<DropdownMenu.Item>{changelog}</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
