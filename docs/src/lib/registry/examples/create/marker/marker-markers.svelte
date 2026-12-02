<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Markers" class="gap-8">
	<Marker.Root>
		<Marker.Content>{previewCopy("A default marker", "默认标记")}</Marker.Content>
	</Marker.Root>
	<Marker.Root>
		<Marker.Icon>
			<IconPlaceholder
				lucide="FileTextIcon"
				tabler="IconFileDescription"
				hugeicons="File01Icon"
				phosphor="FileTextIcon"
				remixicon="RiFileTextLine"
			/>
		</Marker.Icon>
		<Marker.Content>{previewCopy("Marker with icon", "带图标的标记")}</Marker.Content>
	</Marker.Root>
	<Marker.Root role="status">
		<Marker.Icon>
			<Spinner />
		</Marker.Icon>
		<Marker.Content>{previewCopy("Marker with a spinner", "带加载指示器的标记")}</Marker.Content>
	</Marker.Root>
	<Marker.Root role="status">
		<Marker.Icon>
			<Spinner />
		</Marker.Icon>
		<Marker.Content class="shimmer"
			>{previewCopy("Marker with shimmer effect", "带微光效果的标记")}</Marker.Content
		>
	</Marker.Root>
	<Marker.Root role="status">
		<Marker.Content class="shimmer">{previewCopy("Thinking...", "思考中…")}</Marker.Content>
	</Marker.Root>
	<Marker.Root>
		{#snippet child({ props })}
			<a href="#/" {...props}>
				<Marker.Icon>
					<IconPlaceholder
						lucide="GitBranchIcon"
						tabler="IconGitBranch"
						hugeicons="GitBranchIcon"
						phosphor="GitBranchIcon"
						remixicon="RiGitBranchLine"
					/>
				</Marker.Icon>
				<Marker.Content>{previewCopy("Marker as a link", "用作链接的标记")}</Marker.Content>
			</a>
		{/snippet}
	</Marker.Root>
	<Marker.Root class="transition-colors hover:text-foreground">
		{#snippet child({ props })}
			<button {...props} type="button" onclick={() => toast("You clicked the button")}>
				<Marker.Icon>
					<IconPlaceholder
						lucide="ClockIcon"
						tabler="IconClock"
						hugeicons="Clock01Icon"
						phosphor="ClockIcon"
						remixicon="RiTimeLine"
					/>
				</Marker.Icon>
				<Marker.Content class="flex-1">
					<div>{previewCopy("Marker as a button", "用作按钮的标记")}</div>
				</Marker.Content>
				<Marker.Icon>
					<IconPlaceholder
						lucide="ChevronRightIcon"
						tabler="IconChevronRight"
						hugeicons="ArrowRight01Icon"
						phosphor="CaretRightIcon"
						remixicon="RiArrowRightSLine"
					/>
				</Marker.Icon>
			</button>
		{/snippet}
	</Marker.Root>
	<Marker.Root>
		<Marker.Icon>
			<IconPlaceholder
				lucide="CircleUserIcon"
				tabler="IconUserCircle"
				hugeicons="UserCircleIcon"
				phosphor="UserCircleIcon"
				remixicon="RiUserSmileLine"
			/>
		</Marker.Icon>
		<Marker.Content>{previewCopy("Rhea joined the chat", "Rhea 加入了对话")}</Marker.Content>
	</Marker.Root>
	<Marker.Root class="justify-center">
		<Marker.Content>
			<strong class="font-medium">Olivia Rose</strong>
			{previewCopy("left the chat", "离开了对话")}
		</Marker.Content>
	</Marker.Root>
	<Marker.Root class="flex-col">
		<Marker.Icon>
			<IconPlaceholder
				lucide="FileTextIcon"
				tabler="IconFileDescription"
				hugeicons="File01Icon"
				phosphor="FileTextIcon"
				remixicon="RiFileTextLine"
			/>
		</Marker.Icon>
		<Marker.Content
			>{previewCopy("Marker with icon at the top", "图标位于顶部的标记")}</Marker.Content
		>
	</Marker.Root>
</Example>
