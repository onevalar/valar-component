<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Textarea from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Textarea Fields">
	<Field.Group>
		<Field.Field>
			<Field.Label for="textarea-basic">{previewCopy("Basic Textarea", "基础文本域")}</Field.Label>
			<Textarea.Root
				id="textarea-basic"
				placeholder={previewCopy("Enter your message", "输入消息")}
			/>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-comments">{previewCopy("Comments", "评论")}</Field.Label>
			<Textarea.Root
				id="textarea-comments"
				placeholder={previewCopy("Share your thoughts...", "分享你的想法…")}
				class="min-h-[100px]"
			/>
			<Field.Description
				>{previewCopy(
					"Maximum 500 characters allowed.",
					"最多可输入 500 个字符。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-bio">{previewCopy("Bio", "个人简介")}</Field.Label>
			<Field.Description
				>{previewCopy(
					"Tell us about yourself in a few sentences.",
					"用几句话介绍一下自己。"
				)}</Field.Description
			>
			<Textarea.Root
				id="textarea-bio"
				placeholder={previewCopy("I am a...", "我是…")}
				class="min-h-[120px]"
			/>
		</Field.Field>
		<Field.Field>
			<Field.Label for="textarea-desc-after">{previewCopy("Message", "消息")}</Field.Label>
			<Textarea.Root
				id="textarea-desc-after"
				placeholder={previewCopy("Enter your message", "输入消息")}
			/>
			<Field.Description>
				{previewCopy(
					"Enter your message so it is long enough to test the layout.",
					"输入一段足够长的消息以测试排版。"
				)}
			</Field.Description>
		</Field.Field>
		<Field.Field data-invalid>
			<Field.Label for="textarea-invalid"
				>{previewCopy("Invalid Textarea", "无效的文本域")}</Field.Label
			>
			<Textarea.Root
				id="textarea-invalid"
				placeholder={previewCopy("This field has an error", "此字段有误")}
				aria-invalid
			/>
			<Field.Description
				>{previewCopy(
					"This field contains validation errors.",
					"此字段未通过验证。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled>
			<Field.Label for="textarea-disabled-field"
				>{previewCopy("Disabled Field", "已禁用的字段")}</Field.Label
			>
			<Textarea.Root
				id="textarea-disabled-field"
				placeholder={previewCopy("Cannot edit", "无法编辑")}
				disabled
			/>
			<Field.Description
				>{previewCopy("This field is currently disabled.", "此字段目前已禁用。")}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
