<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { getLocale, localizeHref, t } from "$lib/i18n/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import PreviewSwitcher from "./preview-switcher.svelte";

	type Props = {
		item: string;
	};

	let { item }: Props = $props();

	const designSystem = useDesignSystem();
	const previewPath = $derived(localizeHref(`/preview/${item}`, getLocale()));
	const expandedUrl = $derived.by(() => {
		const query = new URL(designSystem.shareUrl).searchParams;
		query.set("fromPreview", "true");
		return `${previewPath}?${query}`;
	});
</script>

<div
	data-slot="preview"
	class="relative -mx-1 flex flex-1 flex-col justify-center overflow-hidden rounded-2xl border border-border sm:mx-0"
>
	<div
		class={cn("z-0 mx-auto flex max-h-(--preview-height) w-full flex-1 flex-col overflow-y-auto")}
	>
		<Button
			href={expandedUrl}
			aria-label={previewCopy("Expand preview", "展开预览")}
			class="absolute top-2 right-2 isolate z-10"
			variant="ghost"
			size="icon-sm"
		>
			<IconPlaceholder
				lucide="MaximizeIcon"
				tabler="IconBorderCorners"
				hugeicons="ArrowExpandIcon"
				phosphor="CornersOutIcon"
				remixicon="RiExpandDiagonalLine"
			/>
		</Button>
		<iframe src={previewPath} class="h-(--preview-height)" title="{t('docs.preview')}: {item}"
		></iframe>
		<PreviewSwitcher {item} />
	</div>
</div>
