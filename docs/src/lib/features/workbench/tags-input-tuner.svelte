<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { TagsInput } from "$lib/registry/ui/tags-input/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { TAGS_INPUT_SPEC } from "./tags-input-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	const examples = [
		{
			key: "keywords",
			label: wb("中文与长标签", "IME and long tags"),
			initial: [
				wb("中文输入法", "Chinese IME"),
				wb(
					"这是一个用于观察窄画布自然换行的长标签关键词",
					"A long keyword for checking natural wrapping in a narrow canvas",
				),
			],
			help: wb(
				"中文输入法组合输入后确认；用英文或全角逗号分隔，也可粘贴多个标签。空输入时按退格选中，再按退格删除。",
				"Confirm IME composition, then separate tags with commas or full-width commas. You can also paste several tags. With an empty input, Backspace selects the last tag; press again to remove it.",
			),
		},
		{
			key: "limited",
			label: wb("验证、重复与上限", "Validation, duplicates, and limits"),
			initial: [wb("设计", "Design")],
			help: wb(
				"每项至少两个字，最多三项，不能重复。试试添加“新”、再次添加“设计”，或添加至第四项；错误由组件自身显示。",
				"Use at least two characters per tag, up to three unique tags. Try “x”, add “Design” again, or add a fourth tag to see the component’s errors.",
			),
		},
		{
			key: "required",
			label: wb("必填标签", "Required tags"),
			initial: [],
			help: wb(
				"至少确认一个标签后才能提交；只输入但未添加不计为标签。",
				"Confirm at least one tag before submitting. Unconfirmed input does not count.",
			),
		},
		{
			key: "readonly",
			label: wb("只读标签", "Read-only tags"),
			initial: [wb("已审核", "Reviewed"), wb("不可修改", "Cannot edit")],
			help: wb(
				"只读值保留提交，不能添加或删除。",
				"Read-only tags are submitted but cannot be added or removed.",
			),
		},
		{
			key: "disabled",
			label: wb("禁用标签", "Disabled tags"),
			initial: [wb("暂停编辑", "Editing paused")],
			help: wb(
				"禁用字段不能编辑，也不参与表单提交。",
				"Disabled fields cannot be edited and are not submitted.",
			),
		},
	];
	let values = $state({
		current: examples.map((example) => [...example.initial]),
		before: examples.map((example) => [...example.initial]),
	});
	let feedback = $state({
		current: wb("尚未提交。", "Not submitted yet."),
		before: wb("尚未提交。", "Not submitted yet."),
	});
	function validateTag(tag: string) {
		return tag.length >= 2 || wb("请至少输入两个字。", "Enter at least two characters.");
	}
	function submit(
		event: SubmitEvent & { currentTarget: HTMLFormElement },
		pane: "current" | "before",
	) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		feedback[pane] = workbenchChinese()
			? `提交结果：${JSON.stringify(
					Object.fromEntries(examples.map((example) => [example.label, data.getAll(example.key)])),
				)}（禁用字段不提交）`
			: `Submitted: ${JSON.stringify(
					Object.fromEntries(examples.map((example) => [example.label, data.getAll(example.key)])),
				)} (disabled fields excluded)`;
	}
</script>

{#snippet canvas(pane: "current" | "before")}
	<div class="grid min-w-0 gap-6 p-3 md:p-6">
		<p class="text-xs text-muted-foreground">
			{wb(
				"仅调整外层几何，不改变最小高度、标签内部样式或换行。输入法、回车、粘贴与键盘删除沿用真实组件；两侧画布独立编辑和提交。",
				"Only the outer geometry changes, not minimum height, tag styling, or wrapping. IME composition, Enter, paste, and keyboard deletion use the real component. Each pane edits and submits independently.",
			)}
		</p>
		<form
			class="grid min-w-0 gap-5"
			onsubmit={(event) => submit(event, pane)}
			onreset={() => (feedback[pane] = wb("尚未提交。", "Not submitted yet."))}
		>
			{#each examples as example, index (example.key)}
				{@const fieldId = `${id}-${pane}-${example.key}`}
				<Field.Field class="min-w-0" data-disabled={example.key === "disabled" || undefined}>
					<Field.Label for={fieldId}>{example.label}</Field.Label>
					<TagsInput
						id={fieldId}
						name={example.key}
						listLabel={wb("标签", "Tags")}
						removeLabel={(tag) => wb(`移除 ${tag}`, `Remove ${tag}`)}
						requiredMessage={wb("请至少添加一个标签。", "Add at least one tag.")}
						messages={workbenchChinese()
							? undefined
							: {
									empty: "A tag cannot be empty.",
									duplicate: "This tag already exists.",
									max: (max) => `Up to ${max} tags.`,
									invalid: "Invalid tag.",
									added: (tag) => `Added ${tag}`,
									removed: (tag) => `Removed ${tag}`,
									selected: (tag) => `Selected ${tag}. Press Delete to remove it.`,
								}}
						bind:value={values[pane][index]}
						delimiter={/[,，]/}
						max={example.key === "limited" ? 3 : 0}
						validate={example.key === "limited" ? validateTag : undefined}
						required={example.key === "required"}
						readonly={example.key === "readonly"}
						disabled={example.key === "disabled"}
						placeholder={wb("输入后按回车或逗号添加", "Type a tag and press Enter or comma")}
						aria-describedby={`${fieldId}-help`}
					/>
					<Field.Description id={`${fieldId}-help`}>{example.help}</Field.Description>
				</Field.Field>
			{/each}
			<div class="flex min-w-0 flex-wrap gap-2">
				<Button type="submit">{wb("提交本画布表单", "Submit this pane’s form")}</Button>
				<Button type="reset" variant="outline">{wb("重置演示标签", "Reset demo tags")}</Button>
			</div>
			<output aria-live="polite" class="min-w-0 text-sm break-all text-muted-foreground"
				>{feedback[pane]}</output
			>
		</form>
	</div>
{/snippet}

<ComponentTuner spec={TAGS_INPUT_SPEC} {canvas}>{@render children()}</ComponentTuner>
