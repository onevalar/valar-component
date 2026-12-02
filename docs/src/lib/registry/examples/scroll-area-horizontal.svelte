<script lang="ts">
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";

	let { artworkGallery = "Artwork gallery", photoBy = "Photo by" } = $props();

	type Artwork = {
		artist: string;
		art: string;
	};

	const works: Artwork[] = [
		{
			artist: "Ornella Binni",
			art: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
		},
		{
			artist: "Tom Byrom",
			art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
		},
		{
			artist: "Vladimir Malyavko",
			art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
		},
	];
</script>

<ScrollArea
	class="w-96 max-w-full rounded-md border whitespace-nowrap"
	orientation="horizontal"
	viewportLabel={artworkGallery}
>
	<div class="flex w-max space-x-4 p-4">
		{#each works as artwork (artwork.artist)}
			<figure class="w-[300px] shrink-0">
				<div class="overflow-hidden rounded-md">
					<img
						src={artwork.art}
						alt="{photoBy} {artwork.artist}"
						class="aspect-[3/4] w-full object-cover"
						width={300}
						height={400}
					/>
				</div>
				<figcaption class="pt-2 text-xs text-muted-foreground">
					{photoBy}
					<span class="font-semibold text-foreground">
						{artwork.artist}
					</span>
				</figcaption>
			</figure>
		{/each}
	</div>
</ScrollArea>
