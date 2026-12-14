<script lang="ts">
	import {
		Breadcrumb,
		BreadcrumbEllipsis,
		BreadcrumbItem,
		BreadcrumbLink,
		BreadcrumbList,
		BreadcrumbPage,
		BreadcrumbSeparator,
	} from "@valar/svelte-ui/breadcrumb";
	import * as DropdownMenu from "@valar/svelte-ui/dropdown-menu";
	import {
		buildBreadcrumbJsonLd,
		collapseBreadcrumbs,
		type CrumbItem,
	} from "../../../groups/actions/data";
	import ActionIcon from "./ActionIcon.svelte";

	let {
		items,
		maxItems,
		truncate = true,
		onNavigate,
	}: {
		items: CrumbItem[];
		maxItems?: number;
		truncate?: boolean;
		onNavigate: (item: CrumbItem) => void;
	} = $props();

	const parts = $derived(collapseBreadcrumbs(items, maxItems));
	const jsonLd = $derived(buildBreadcrumbJsonLd(items));
	const lastId = $derived(items[items.length - 1]?.id);
</script>

{#if items.length === 0}
	<span class="act-meta">暂无路径层级</span>
{:else}
	<Breadcrumb aria-label="文件导航" class="act-bc-nav">
		{#if jsonLd}
			{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
		{/if}
		<BreadcrumbList>
			{#each parts.leading as item, i (item.id)}
				{#if i > 0}
					<BreadcrumbSeparator />
				{/if}
				<BreadcrumbItem>
					{#if item.id === lastId || !item.href}
						<BreadcrumbPage class="act-bc-page" title={item.label}>
							{#if item.icon}<ActionIcon name={item.icon} />{/if}
							<span class={truncate ? "act-bc-truncate" : undefined}>{item.label}</span>
						</BreadcrumbPage>
					{:else}
						<BreadcrumbLink
							class="act-bc-link"
							href={item.href}
							title={item.label}
							onclick={(e) => {
								e.preventDefault();
								onNavigate(item);
							}}
						>
							{#if item.icon}<ActionIcon name={item.icon} />{/if}
							<span class={truncate ? "act-bc-truncate" : undefined}>{item.label}</span>
						</BreadcrumbLink>
					{/if}
				</BreadcrumbItem>
			{/each}

			{#if parts.collapsed.length > 0}
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger
							class="act-bc-menu-trigger"
							aria-label="展开折叠的路径层级"
						>
							<BreadcrumbEllipsis label="展开折叠的路径层级" />
						</DropdownMenu.Trigger>
						<DropdownMenu.Content side="bottom" align="start" sideOffset={4}>
							{#each parts.collapsed as item (item.id)}
								<DropdownMenu.Item
									class="act-bc-dropdown-item"
									onSelect={() => onNavigate(item)}
								>
									{#if item.icon}<ActionIcon name={item.icon} />{/if}
									<span>{item.label}</span>
								</DropdownMenu.Item>
							{/each}
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</BreadcrumbItem>
			{/if}

			{#each parts.trailing as item (item.id)}
				<BreadcrumbSeparator />
				<BreadcrumbItem>
					{#if item.id === lastId || !item.href}
						<BreadcrumbPage class="act-bc-page" title={item.label}>
							{#if item.icon}<ActionIcon name={item.icon} />{/if}
							<span class={truncate ? "act-bc-truncate" : undefined}>{item.label}</span>
						</BreadcrumbPage>
					{:else}
						<BreadcrumbLink
							class="act-bc-link"
							href={item.href}
							title={item.label}
							onclick={(e) => {
								e.preventDefault();
								onNavigate(item);
							}}
						>
							{#if item.icon}<ActionIcon name={item.icon} />{/if}
							<span class={truncate ? "act-bc-truncate" : undefined}>{item.label}</span>
						</BreadcrumbLink>
					{/if}
				</BreadcrumbItem>
			{/each}
		</BreadcrumbList>
	</Breadcrumb>
{/if}
