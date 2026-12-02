<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="In Card">
	<Card.Root class="w-full">
		<Card.Header>
			<Card.Title>{previewCopy("Card with Input Group", "带输入组的卡片")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"This is a card with an input group.",
					"卡片中包含一个输入组。"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<Field.Group>
				<Field.Field>
					<Field.Label for="email-input">{previewCopy("Email Address", "电子邮箱")}</Field.Label>
					<InputGroup.Root>
						<InputGroup.Input id="email-input" type="email" placeholder="you@example.com" />
						<InputGroup.Addon align="inline-end">
							<IconPlaceholder
								lucide="MailIcon"
								tabler="IconMail"
								hugeicons="MailIcon"
								phosphor="EnvelopeIcon"
								remixicon="RiMailLine"
							/>
						</InputGroup.Addon>
					</InputGroup.Root>
				</Field.Field>
				<Field.Field>
					<Field.Label for="website-input">{previewCopy("Website URL", "网站地址")}</Field.Label>
					<InputGroup.Root>
						<InputGroup.Addon>
							<InputGroup.Text>https://</InputGroup.Text>
						</InputGroup.Addon>
						<InputGroup.Input id="website-input" placeholder="example.com" />
						<InputGroup.Addon align="inline-end">
							<IconPlaceholder
								lucide="ExternalLinkIcon"
								tabler="IconExternalLink"
								hugeicons="LinkSquare02Icon"
								phosphor="ArrowSquareOutIcon"
								remixicon="RiExternalLinkLine"
							/>
						</InputGroup.Addon>
					</InputGroup.Root>
				</Field.Field>
				<Field.Field>
					<Field.Label for="feedback-textarea"
						>{previewCopy("Feedback & Comments", "反馈与评论")}</Field.Label
					>
					<InputGroup.Root>
						<InputGroup.Textarea
							id="feedback-textarea"
							placeholder={previewCopy("Share your thoughts...", "分享你的想法…")}
							class="min-h-[100px]"
						/>
						<InputGroup.Addon align="block-end">
							<InputGroup.Text>{previewCopy("0/500 characters", "0/500 字符")}</InputGroup.Text>
						</InputGroup.Addon>
					</InputGroup.Root>
				</Field.Field>
			</Field.Group>
		</Card.Content>
		<Card.Footer class="justify-end gap-2">
			<Button variant="outline">{previewCopy("Cancel", "取消")}</Button>
			<Button>{previewCopy("Submit", "提交")}</Button>
		</Card.Footer>
	</Card.Root>
</Example>
