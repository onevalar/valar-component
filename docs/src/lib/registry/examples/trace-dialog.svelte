<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		searchedTheWebForCache = "Searched the web for cache keys",
		threeResultsWereUsedIn = "Three results were used in the response.",
		opensInANewTab = "(opens in a new tab)",
		cachingBuildOutputs = "Caching build outputs",
		imageOptimizationReference = "Image optimization reference",
		deployHooksAndCacheKeys = "Deploy hooks and cache keys",
		closeLabel = "Close",
	} = $props();

	const results = $derived([
		{
			title: cachingBuildOutputs,
			url: "https://nextjs.org/docs/app/guides/caching",
		},
		{
			title: imageOptimizationReference,
			url: "https://nextjs.org/docs/app/api-reference/components/image",
		},
		{
			title: deployHooksAndCacheKeys,
			url: "https://vercel.com/docs/deploy-hooks",
		},
	]);
</script>

<Trace.Root class="max-w-sm">
	<Dialog.Root>
		<Dialog.Trigger>
			<Trace.Line>
				<Trace.Icon>
					<GlobeIcon />
				</Trace.Icon>
				<Trace.Title>{searchedTheWebForCache}</Trace.Title>
				<Trace.Icon>
					<ChevronRightIcon />
				</Trace.Icon>
			</Trace.Line>
		</Dialog.Trigger>
		<Dialog.Content {closeLabel}>
			<Dialog.Header>
				<Dialog.Title>{searchedTheWebForCache}</Dialog.Title>
				<Dialog.Description>{threeResultsWereUsedIn}</Dialog.Description>
			</Dialog.Header>
			<Trace.Root>
				{#each results as result, index (index)}
					<a href={result.url} target="_blank" rel="noreferrer">
						<Trace.Line>
							<Trace.Icon>
								<GlobeIcon />
							</Trace.Icon>
							<Trace.Title>
								{result.title}
								<span class="sr-only"> {opensInANewTab}</span>
							</Trace.Title>
							<Trace.Icon>
								<ArrowUpRightIcon />
							</Trace.Icon>
						</Trace.Line>
					</a>
				{/each}
			</Trace.Root>
		</Dialog.Content>
	</Dialog.Root>
</Trace.Root>
