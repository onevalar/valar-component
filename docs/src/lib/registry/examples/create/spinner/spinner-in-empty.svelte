<script lang="ts">
	import * as Empty from "$lib/registry/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Empty State" containerClass="lg:col-span-full">
	<Empty.Root class="min-h-[300px]">
		<Empty.Header>
			<Empty.Media variant="icon">
				<Spinner aria-label={previewCopy("Loading", "加载中")} />
			</Empty.Media>
			<Empty.Title>{previewCopy("No projects yet", "暂无项目")}</Empty.Title>
			<Empty.Description>
				{previewCopy(
					"You haven't created any projects yet. Get started by creating your first project.",
					"你还没有创建项目。先创建第一个项目吧。"
				)}
			</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<div class="flex gap-2">
				<Button href="#/">{previewCopy("Create project", "创建项目")}</Button>
				<Button variant="outline">{previewCopy("Import project", "导入项目")}</Button>
			</div>
			<Button variant="link" href="#/" class="text-muted-foreground">
				{previewCopy("Learn more", "了解更多")}
				<IconPlaceholder
					lucide="ArrowRightIcon"
					tabler="IconArrowRight"
					hugeicons="ArrowRight02Icon"
					phosphor="ArrowRightIcon"
					remixicon="RiArrowRightLine"
				/>
			</Button>
		</Empty.Content>
	</Empty.Root>
</Example>
