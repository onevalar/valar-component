<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import AttachmentRemove from "./attachment-remove.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Content Only" class="gap-8">
	<div class="flex w-full flex-col gap-2">
		<div class="px-1 text-xs font-medium text-muted-foreground">{previewCopy("Title", "标题")}</div>
		<div class="flex flex-col gap-3">
			{#each [previewCopy("React Documentation", "React 文档"), "Tailwind CSS"] as title (title)}
				<Attachment.Root class="w-full">
					<Attachment.Content><Attachment.Title>{title}</Attachment.Title></Attachment.Content>
					<Attachment.Actions>
						<AttachmentRemove label={previewCopy(`Remove ${title}`, `移除 ${title}`)} />
					</Attachment.Actions>
				</Attachment.Root>
			{/each}
			<Attachment.Root size="sm" class="w-48">
				<Attachment.Content><Attachment.Title>Valar Svelte</Attachment.Title></Attachment.Content>
				<Attachment.Trigger aria-label={previewCopy("Open Valar Svelte", "打开 Valar Svelte")}>
					{#snippet child({ props })}
						<a href="https://ui.Valar.com" target="_blank" rel="noopener noreferrer" {...props}></a>
					{/snippet}
				</Attachment.Trigger>
			</Attachment.Root>
		</div>
	</div>
	<div class="flex w-full flex-col gap-2">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Title and Description", "标题与描述")}
		</div>
		<div class="flex flex-col gap-3">
			<Attachment.Root class="w-full">
				<Attachment.Content>
					<Attachment.Title
						>{previewCopy("Building accessible components", "构建无障碍组件")}</Attachment.Title
					>
					<Attachment.Description
						>{previewCopy(
							"react.dev · 8 min read",
							"react.dev · 阅读约 8 分钟"
						)}</Attachment.Description
					>
				</Attachment.Content>
				<Attachment.Actions>
					<AttachmentRemove
						label={previewCopy("Remove Building accessible components", "移除「构建无障碍组件」")}
					/>
				</Attachment.Actions>
			</Attachment.Root>
			<Attachment.Root class="w-full">
				<Attachment.Content>
					<Attachment.Title
						>{previewCopy("Utility-first CSS framework", "实用类优先的 CSS 框架")}</Attachment.Title
					>
					<Attachment.Description>tailwindcss.com</Attachment.Description>
				</Attachment.Content>
				<Attachment.Actions>
					<AttachmentRemove
						label={previewCopy(
							"Remove Utility-first CSS framework",
							"移除「实用类优先的 CSS 框架」"
						)}
					/>
				</Attachment.Actions>
			</Attachment.Root>
			<Attachment.Root size="sm" class="w-full max-w-80">
				<Attachment.Content>
					<Attachment.Title
						>{previewCopy("Compound components in React", "React 中的复合组件")}</Attachment.Title
					>
					<Attachment.Description>ui.Valar.com/docs</Attachment.Description>
				</Attachment.Content>
				<Attachment.Trigger
					aria-label={previewCopy(
						"Open Compound components in React",
						"打开「React 中的复合组件」"
					)}
				>
					{#snippet child({ props })}
						<a href="https://ui.Valar.com/docs" target="_blank" rel="noopener noreferrer" {...props}
						></a>
					{/snippet}
				</Attachment.Trigger>
			</Attachment.Root>
		</div>
	</div>
</Example>
