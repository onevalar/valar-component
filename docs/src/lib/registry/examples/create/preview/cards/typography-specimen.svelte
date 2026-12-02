<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { FONTS } from "$lib/fonts.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	const designSystem = useDesignSystem();

	const currentBody = $derived(FONTS.find((f) => f.value === designSystem.font));
	const currentHeading = $derived(
		designSystem.fontHeading === "inherit"
			? undefined
			: FONTS.find((f) => f.value === designSystem.fontHeading)
	);

	const headingLabel = $derived(
		currentHeading?.name && currentHeading.name !== currentBody?.name
			? currentHeading.name
			: previewCopy("Inherit", "继承")
	);
	const bodyLabel = $derived(currentBody?.name ?? previewCopy("Default", "默认"));

	const categoryItems = [
		{
			get label() {
				return previewCopy("General", "常规");
			},
			value: "general",
		},
		{
			get label() {
				return previewCopy("Bug Report", "问题报告");
			},
			value: "bug",
		},
		{
			get label() {
				return previewCopy("Feature Request", "功能建议");
			},
			value: "feature",
		},
		{
			get label() {
				return previewCopy("Improvement", "改进建议");
			},
			value: "improvement",
		},
	];

	let categoryValue = $state<string>("general");
	const categoryLabel = $derived(
		categoryItems.find((item) => item.value === categoryValue)?.label ?? "General"
	);
</script>

<Card.Root>
	<Card.Content class="flex flex-col gap-2">
		<div class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
			{headingLabel} - {bodyLabel}
		</div>
		<p class="cn-font-heading text-2xl font-medium">
			{previewCopy("Designing with rhythm and hierarchy.", "让设计有节奏、有层次。")}
		</p>
		<p class="text-sm leading-relaxed text-muted-foreground">
			{previewCopy(
				"A strong body style keeps long-form content readable and balances the visual weight of headings.",
				"合适的正文样式让长文易读，也能平衡标题的视觉分量。"
			)}
		</p>
		<p class="text-sm leading-relaxed text-muted-foreground">
			{previewCopy(
				"Thoughtful spacing and cadence help paragraphs scan quickly without feeling dense.",
				"适当的间距与节奏让段落便于浏览，又不显拥挤。"
			)}
		</p>
	</Card.Content>
	<Card.Footer>
		<Dialog.Root>
			<Dialog.Trigger>
				{#snippet child({ props })}
					<Button variant="outline" class="w-full" {...props}
						>{previewCopy("Share Feedback", "提交反馈")}</Button
					>
				{/snippet}
			</Dialog.Trigger>
			<Dialog.Content>
				<Dialog.Header>
					<Dialog.Title>{previewCopy("Share Feedback", "提交反馈")}</Dialog.Title>
					<Dialog.Description
						>{previewCopy(
							"Let us know how we can improve your experience.",
							"告诉我们如何改善你的使用体验。"
						)}</Dialog.Description
					>
				</Dialog.Header>
				<Field.Group>
					<div class="grid grid-cols-2 gap-3">
						<Field.Field>
							<Field.Label for="feedback-name">{previewCopy("Name", "姓名")}</Field.Label>
							<Input id="feedback-name" placeholder={previewCopy("Your name", "你的姓名")} />
						</Field.Field>
						<Field.Field>
							<Field.Label for="feedback-email">{previewCopy("Email", "邮箱")}</Field.Label>
							<Input id="feedback-email" type="email" placeholder="you@example.com" />
						</Field.Field>
					</div>
					<Field.Field>
						<Field.Label for="feedback-category">{previewCopy("Category", "类别")}</Field.Label>
						<Select.Root type="single" bind:value={categoryValue}>
							<Select.Trigger id="feedback-category" class="w-full">{categoryLabel}</Select.Trigger>
							<Select.Content>
								<Select.Group>
									{#each categoryItems as item (item.value)}
										<Select.Item value={item.value}>{item.label}</Select.Item>
									{/each}
								</Select.Group>
							</Select.Content>
						</Select.Root>
					</Field.Field>
					<Field.Field>
						<Field.Label for="feedback-message">{previewCopy("Message", "消息")}</Field.Label>
						<Textarea
							id="feedback-message"
							placeholder={previewCopy("Tell us what's on your mind...", "写下你的想法…")}
							class="min-h-24 resize-none"
						/>
					</Field.Field>
				</Field.Group>
				<Dialog.Footer>
					<Dialog.Close>
						{#snippet child({ props })}
							<Button variant="outline" {...props}>{previewCopy("Cancel", "取消")}</Button>
						{/snippet}
					</Dialog.Close>
					<Button>{previewCopy("Submit", "提交")}</Button>
				</Dialog.Footer>
			</Dialog.Content>
		</Dialog.Root>
	</Card.Footer>
</Card.Root>
