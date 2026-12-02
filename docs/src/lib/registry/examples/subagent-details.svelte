<script lang="ts">
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";

	let {
		ranTheResearchAgent = "Ran the research agent",
		count48s = "48s",
		findOutWhyImageOptimization = "Find out why image optimization reruns on every deploy.",
		ranGrepRnCachekeyScripts = "Ran grep -rn cacheKey scripts",
		ranSedN1315p = "Ran sed -n 13,15p scripts/optimize-images.ts",
		theCacheIsKeyedOn = "The cache is keyed on the commit SHA.",
	} = $props();
</script>

<Trace.Root class="max-w-sm">
	<Trace.Collapsible open>
		<Trace.CollapsibleTrigger>
			<Trace.Line>
				<Trace.Icon>
					<CircleCheckIcon />
				</Trace.Icon>
				<Trace.Title>{ranTheResearchAgent}</Trace.Title>
				<Trace.Description>{count48s}</Trace.Description>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent class="flex flex-col gap-3">
			<div class="flex flex-wrap gap-1.5">
				<Badge variant="secondary">anthropic/claude-sonnet-4.5</Badge>
				<Badge variant="outline" class="font-mono">runCommand</Badge>
			</div>
			<p>{findOutWhyImageOptimization}</p>
			<Trace.Root>
				<Trace.Line>
					<Trace.Icon>
						<CircleCheckIcon />
					</Trace.Icon>
					<Trace.Title>{ranGrepRnCachekeyScripts}</Trace.Title>
				</Trace.Line>
				<Trace.Line>
					<Trace.Icon>
						<CircleCheckIcon />
					</Trace.Icon>
					<Trace.Title>{ranSedN1315p}</Trace.Title>
				</Trace.Line>
			</Trace.Root>
			<p>{theCacheIsKeyedOn}</p>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Trace.Root>
