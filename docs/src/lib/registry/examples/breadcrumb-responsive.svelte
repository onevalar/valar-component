<script lang="ts">
	import { MediaQuery } from "svelte/reactivity";
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		breadcrumbNavigation: "Breadcrumb navigation",
		toggleMenu: "Toggle menu",
		more: "More",
		toggleMenu2: "Toggle Menu",
		navigateTo: "Navigate to",
		selectAPageToNavigateTo: "Select a page to navigate to.",
		close: "Close",
		home: "Home",
		documentation: "Documentation",
		buildYourApplication: "Build Your Application",
		dataFetching: "Data Fetching",
		cachingAndRevalidating: "Caching and Revalidating",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const items = $derived([
		{ href: "#", label: copy.home },
		{ href: "#", label: copy.documentation },
		{ href: "#", label: copy.buildYourApplication },
		{ href: "#", label: copy.dataFetching },
		{ label: copy.cachingAndRevalidating },
	]);

	const ITEMS_TO_DISPLAY = 3;

	let open = $state(false);

	const isDesktop = new MediaQuery("(min-width: 768px)");
</script>

<Breadcrumb.Root aria-label={copy.breadcrumbNavigation}>
	<Breadcrumb.List>
		<Breadcrumb.Item>
			<Breadcrumb.Link href={items[0].href}>
				{items[0].label}
			</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator />
		{#if items.length > ITEMS_TO_DISPLAY}
			<Breadcrumb.Item>
				{#if isDesktop.current}
					<DropdownMenu.Root bind:open>
						<DropdownMenu.Trigger class="flex items-center gap-1" aria-label={copy.toggleMenu}>
							<Breadcrumb.Ellipsis label={copy.more} class="size-4" />
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="start">
							{#each items.slice(1, -2) as item, i (i)}
								<DropdownMenu.Item>
									<a href={item.href ? item.href : "#"}>
										{item.label}
									</a>
								</DropdownMenu.Item>
							{/each}
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				{:else}
					<Drawer.Root bind:open>
						<Drawer.Trigger aria-label={copy.toggleMenu2}>
							<Breadcrumb.Ellipsis label={copy.more} class="size-4" />
						</Drawer.Trigger>
						<Drawer.Content>
							<Drawer.Header class="text-start">
								<Drawer.Title>{copy.navigateTo}</Drawer.Title>
								<Drawer.Description>{copy.selectAPageToNavigateTo}</Drawer.Description>
							</Drawer.Header>
							<div class="grid gap-1 px-4">
								{#each items.slice(1, -2) as item, i (i)}
									<a href={item.href ? item.href : "#"} class="py-1 text-sm">
										{item.label}
									</a>
								{/each}
							</div>
							<Drawer.Footer class="pt-4">
								<Drawer.Close class={buttonVariants({ variant: "outline" })}
									>{copy.close}</Drawer.Close
								>
							</Drawer.Footer>
						</Drawer.Content>
					</Drawer.Root>
				{/if}
			</Breadcrumb.Item>
			<Breadcrumb.Separator />
		{/if}

		{#each items.slice(-ITEMS_TO_DISPLAY + 1) as item (item.label)}
			<Breadcrumb.Item>
				{#if item.href}
					<Breadcrumb.Link href={item.href} class="max-w-20 truncate md:max-w-none">
						{item.label}
					</Breadcrumb.Link>
					<Breadcrumb.Separator />
				{:else}
					<Breadcrumb.Page class="max-w-20 truncate md:max-w-none">
						{item.label}
					</Breadcrumb.Page>
				{/if}
			</Breadcrumb.Item>
		{/each}
	</Breadcrumb.List>
</Breadcrumb.Root>
