<script lang="ts">
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";

	const defaultCopy = {
		breadcrumbNavigation: "Breadcrumb navigation",
		home: "Home",
		more: "More",
		components: "Components",
		breadcrumb: "Breadcrumb",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Breadcrumb.Root aria-label={copy.breadcrumbNavigation}>
	<Breadcrumb.List>
		<Breadcrumb.Item>
			<Breadcrumb.Link href="/">{copy.home}</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator />
		<Breadcrumb.Item>
			<Breadcrumb.Ellipsis label={copy.more} />
		</Breadcrumb.Item>
		<Breadcrumb.Separator />
		<Breadcrumb.Item>
			<Breadcrumb.Link href="/docs/components">{copy.components}</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator />
		<Breadcrumb.Item>
			<Breadcrumb.Page>{copy.breadcrumb}</Breadcrumb.Page>
		</Breadcrumb.Item>
	</Breadcrumb.List>
</Breadcrumb.Root>
