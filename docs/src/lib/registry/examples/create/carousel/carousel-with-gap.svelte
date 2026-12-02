<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Carousel from "$lib/registry/ui/carousel/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Gap">
	<Carousel.Root
		aria-roledescription={previewCopy("carousel", "轮播")}
		class="mx-auto max-w-xs sm:max-w-sm"
	>
		<Carousel.Content class="-ml-1">
			{#each Array(5) as _, index (index)}
				<Carousel.Item
					aria-roledescription={previewCopy("slide", "幻灯片")}
					class="pl-1 md:basis-1/2"
				>
					<div class="p-1">
						<Card.Root>
							<Card.Content class="flex aspect-square items-center justify-center p-6">
								<span class="text-2xl font-semibold">{index + 1}</span>
							</Card.Content>
						</Card.Root>
					</div>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
		<Carousel.Previous
			label={previewCopy("Previous slide", "上一张")}
			class="hidden sm:inline-flex"
		/>
		<Carousel.Next label={previewCopy("Next slide", "下一张")} class="hidden sm:inline-flex" />
	</Carousel.Root>
</Example>
