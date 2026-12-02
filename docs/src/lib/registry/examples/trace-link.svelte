<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import * as Trace from "$lib/registry/ui/trace/index.js";

	let {
		readAppsV4LibDocs = "Read apps/v4/lib/docs.ts",
		installAstroDocsAstroBuild = "Install Astro | docs.astro.build",
		opensInANewTab = "(opens in a new tab)",
	} = $props();
</script>

<Trace.Root class="max-w-sm">
	<a href="#link">
		<Trace.Line>
			<Trace.Icon>
				<FileTextIcon />
			</Trace.Icon>
			<Trace.Title>{readAppsV4LibDocs}</Trace.Title>
			<Trace.Icon>
				<ChevronRightIcon />
			</Trace.Icon>
		</Trace.Line>
	</a>
	<a href="https://docs.astro.build/en/install-and-setup/" target="_blank" rel="noreferrer">
		<Trace.Line>
			<Trace.Icon>
				<GlobeIcon />
			</Trace.Icon>
			<Trace.Title>
				{installAstroDocsAstroBuild}
				<span class="sr-only"> {opensInANewTab}</span>
			</Trace.Title>
			<Trace.Icon>
				<ArrowUpRightIcon />
			</Trace.Icon>
		</Trace.Line>
	</a>
</Trace.Root>
