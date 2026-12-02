<script lang="ts">
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";

	const defaultCopy = {
		breadcrumbNavigation: "Breadcrumb navigation",
		home: "Home",
		components: "Components",
		breadcrumb: "Breadcrumb",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Breadcrumb.Root aria-label={copy.breadcrumbNavigation}>
	<Breadcrumb.List>
		<Breadcrumb.Item>
			<Breadcrumb.Link href="#link-component">{copy.home}</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator />
		<Breadcrumb.Item>
			<Breadcrumb.Link href="#link-component">{copy.components}</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator />
		<Breadcrumb.Item>
			<Breadcrumb.Page>{copy.breadcrumb}</Breadcrumb.Page>
		</Breadcrumb.Item>
	</Breadcrumb.List>
</Breadcrumb.Root>
