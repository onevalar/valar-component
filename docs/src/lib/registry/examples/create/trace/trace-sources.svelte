<script lang="ts">
	import * as Trace from "$lib/registry/ui/trace/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const SOURCES = [
		{
			title: previewCopy("Caching build outputs | example.com", "缓存构建产物 | example.com"),
			href: "https://example.com/docs/caching",
		},
		{
			title: previewCopy(
				"Image optimization reference | example.com",
				"图片优化参考 | example.com"
			),
			href: "https://example.com/docs/images",
		},
		{
			title: previewCopy(
				"Deploy hooks and cache keys | example.com",
				"部署钩子与缓存键 | example.com"
			),
			href: "https://example.com/docs/deploy-hooks",
		},
	];
</script>

<Example title="Sources">
	<Trace.Collapsible class="max-w-md" open>
		<Trace.CollapsibleTrigger>
			<Trace.Line>
				<Trace.Title
					>{previewCopy("Used", "已使用")}
					{SOURCES.length}
					{previewCopy("sources", "个来源")}</Trace.Title
				>
			</Trace.Line>
		</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<Trace.Root>
				{#each SOURCES as source, index (index)}
					<a href={source.href} target="_blank" rel="noreferrer">
						<Trace.Line>
							<Trace.Icon>
								<IconPlaceholder
									lucide="GlobeIcon"
									tabler="IconGlobe"
									hugeicons="Globe02Icon"
									phosphor="GlobeIcon"
									remixicon="RiGlobeLine"
								/>
							</Trace.Icon>
							<Trace.Title>
								{source.title}
								<span class="sr-only">
									{previewCopy("(opens in a new tab)", "（在新标签页中打开）")}</span
								>
							</Trace.Title>
							<Trace.Icon>
								<IconPlaceholder
									lucide="ArrowUpRightIcon"
									tabler="IconArrowUpRight"
									hugeicons="ArrowUpRight01Icon"
									phosphor="ArrowUpRightIcon"
									remixicon="RiArrowRightUpLine"
								/>
							</Trace.Icon>
						</Trace.Line>
					</a>
				{/each}
			</Trace.Root>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Example>
