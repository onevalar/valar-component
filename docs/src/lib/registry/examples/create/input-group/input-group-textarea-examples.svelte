<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Textarea">
	<Field.Group>
		<Field.Field>
			<Field.Label for="textarea-header-footer-12"
				>{previewCopy("Default Textarea (No Input Group)", "默认文本域（无输入组）")}</Field.Label
			>
			<Textarea
				id="textarea-header-footer-12"
				placeholder={previewCopy("Enter your text here...", "在此输入文本…")}
			/>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-header-footer-13"
				>{previewCopy("Input Group", "输入组")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Textarea
					id="textarea-header-footer-13"
					placeholder={previewCopy("Enter your text here...", "在此输入文本…")}
				/>
			</InputGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-invalid="true">
			<Field.Label for="textarea-header-footer-14">{previewCopy("Invalid", "无效")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Textarea
					id="textarea-header-footer-14"
					placeholder={previewCopy("Enter your text here...", "在此输入文本…")}
					aria-invalid="true"
				/>
			</InputGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled="true">
			<Field.Label for="textarea-header-footer-15">{previewCopy("Disabled", "已禁用")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Textarea
					id="textarea-header-footer-15"
					placeholder={previewCopy("Enter your text here...", "在此输入文本…")}
					disabled
				/>
			</InputGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="prompt-31"
				>{previewCopy("Addon (block-start)", "附加项（block-start）")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Textarea id="prompt-31" />
				<InputGroup.Addon align="block-start">
					<InputGroup.Text
						>{previewCopy("Ask, Search or Chat...", "提问、搜索或聊天…")}</InputGroup.Text
					>
					<IconPlaceholder
						lucide="InfoIcon"
						tabler="IconInfoCircle"
						hugeicons="AlertCircleIcon"
						phosphor="InfoIcon"
						remixicon="RiInformationLine"
						class="ml-auto text-muted-foreground"
					/>
				</InputGroup.Addon>
			</InputGroup.Root>
			<Field.Description
				>{previewCopy(
					"This is a description of the input group.",
					"这是输入组的说明。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-header-footer-30"
				>{previewCopy("Addon (block-end)", "附加项（block-end）")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Textarea
					id="textarea-header-footer-30"
					placeholder={previewCopy("Enter your text here...", "在此输入文本…")}
				/>
				<InputGroup.Addon align="block-end">
					<InputGroup.Text>{previewCopy("0/280 characters", "0/280 字符")}</InputGroup.Text>
					<InputGroup.Button
						aria-label={previewCopy("Send", "发送")}
						variant="default"
						size="icon-xs"
						class="ml-auto"
					>
						<IconPlaceholder
							lucide="ArrowUpIcon"
							tabler="IconArrowUp"
							hugeicons="ArrowUpIcon"
							phosphor="ArrowUpIcon"
							remixicon="RiArrowUpLine"
						/>
					</InputGroup.Button>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-comment-31"
				>{previewCopy("Addon (Buttons)", "附加项（按钮）")}</Field.Label
			>
			<InputGroup.Root>
				<InputGroup.Textarea
					id="textarea-comment-31"
					placeholder={previewCopy("Share your thoughts...", "分享你的想法…")}
					class="min-h-[120px]"
				/>
				<InputGroup.Addon align="block-end">
					<InputGroup.Button variant="ghost" class="ml-auto" size="sm"
						>{previewCopy("Cancel", "取消")}</InputGroup.Button
					>
					<InputGroup.Button variant="default" size="sm"
						>{previewCopy("Post Comment", "发表评论")}</InputGroup.Button
					>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-code-32">{previewCopy("Code Editor", "代码编辑器")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Textarea
					id="textarea-code-32"
					placeholder="console.log('Hello, world!');"
					class="min-h-[300px] py-3"
				/>
				<InputGroup.Addon align="block-start" class="border-b">
					<InputGroup.Text class="font-mono font-medium">
						<IconPlaceholder
							lucide="CodeIcon"
							tabler="IconBrandJavascript"
							hugeicons="CodeIcon"
							phosphor="CodeIcon"
							remixicon="RiCodeLine"
						/>
						script.js
					</InputGroup.Text>
					<InputGroup.Button
						aria-label={previewCopy("Refresh", "刷新")}
						size="icon-xs"
						class="ml-auto"
					>
						<IconPlaceholder
							lucide="RefreshCwIcon"
							tabler="IconRefresh"
							hugeicons="RefreshIcon"
							phosphor="ArrowClockwiseIcon"
							remixicon="RiRefreshLine"
						/>
					</InputGroup.Button>
					<InputGroup.Button
						aria-label={previewCopy("Copy", "复制")}
						size="icon-xs"
						variant="ghost"
					>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="CopyIcon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
					</InputGroup.Button>
				</InputGroup.Addon>
				<InputGroup.Addon align="block-end" class="border-t">
					<InputGroup.Text>{previewCopy("Line 1, Column 1", "第 1 行，第 1 列")}</InputGroup.Text>
					<InputGroup.Text class="ml-auto">JavaScript</InputGroup.Text>
				</InputGroup.Addon>
			</InputGroup.Root>
		</Field.Field>
	</Field.Group>
</Example>
