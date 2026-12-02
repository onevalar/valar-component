<script lang="ts">
	import DotIcon from "@lucide/svelte/icons/dot";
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
			<Breadcrumb.Link href="/">{copy.home}</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator>
			<DotIcon />
		</Breadcrumb.Separator>
		<Breadcrumb.Item>
			<Breadcrumb.Link href="/components">{copy.components}</Breadcrumb.Link>
		</Breadcrumb.Item>
		<Breadcrumb.Separator>
			<DotIcon />
		</Breadcrumb.Separator>
		<Breadcrumb.Item>
			<Breadcrumb.Page>{copy.breadcrumb}</Breadcrumb.Page>
		</Breadcrumb.Item>
	</Breadcrumb.List>
</Breadcrumb.Root>
