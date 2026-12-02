<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Variants & Sizes">
	<div class="flex flex-wrap items-center gap-2">
		<Button size="xs">{previewCopy("Default", "默认")}</Button>
		<Button size="xs" variant="secondary">{previewCopy("Secondary", "次要")}</Button>
		<Button size="xs" variant="outline">{previewCopy("Outline", "描边")}</Button>
		<Button size="xs" variant="ghost">{previewCopy("Ghost", "无底色")}</Button>
		<Button size="xs" variant="destructive">{previewCopy("Destructive", "危险操作")}</Button>
		<Button size="xs" variant="link">{previewCopy("Link", "链接")}</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="sm">{previewCopy("Default", "默认")}</Button>
		<Button size="sm" variant="secondary">{previewCopy("Secondary", "次要")}</Button>
		<Button size="sm" variant="outline">{previewCopy("Outline", "描边")}</Button>
		<Button size="sm" variant="ghost">{previewCopy("Ghost", "无底色")}</Button>
		<Button size="sm" variant="destructive">{previewCopy("Destructive", "危险操作")}</Button>
		<Button size="sm" variant="link">{previewCopy("Link", "链接")}</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button>{previewCopy("Default", "默认")}</Button>
		<Button variant="secondary">{previewCopy("Secondary", "次要")}</Button>
		<Button variant="outline">{previewCopy("Outline", "描边")}</Button>
		<Button variant="ghost">{previewCopy("Ghost", "无底色")}</Button>
		<Button variant="destructive">{previewCopy("Destructive", "危险操作")}</Button>
		<Button variant="link">{previewCopy("Link", "链接")}</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="lg">{previewCopy("Default", "默认")}</Button>
		<Button size="lg" variant="secondary">{previewCopy("Secondary", "次要")}</Button>
		<Button size="lg" variant="outline">{previewCopy("Outline", "描边")}</Button>
		<Button size="lg" variant="ghost">{previewCopy("Ghost", "无底色")}</Button>
		<Button size="lg" variant="destructive">{previewCopy("Destructive", "危险操作")}</Button>
		<Button size="lg" variant="link">{previewCopy("Link", "链接")}</Button>
	</div>
</Example>
