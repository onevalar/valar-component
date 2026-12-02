<script lang="ts">
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Invalid States">
	<div class="flex flex-wrap items-center gap-2">
		<Button size="xs" aria-invalid="true">{previewCopy("Default", "默认")}</Button>
		<Button size="xs" variant="secondary" aria-invalid="true"
			>{previewCopy("Secondary", "次要")}</Button
		>
		<Button size="xs" variant="outline" aria-invalid="true">{previewCopy("Outline", "描边")}</Button
		>
		<Button size="xs" variant="ghost" aria-invalid="true">{previewCopy("Ghost", "无底色")}</Button>
		<Button size="xs" variant="destructive" aria-invalid="true"
			>{previewCopy("Destructive", "危险操作")}</Button
		>
		<Button size="xs" variant="link" aria-invalid="true">{previewCopy("Link", "链接")}</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="sm" aria-invalid="true">{previewCopy("Default", "默认")}</Button>
		<Button size="sm" variant="secondary" aria-invalid="true"
			>{previewCopy("Secondary", "次要")}</Button
		>
		<Button size="sm" variant="outline" aria-invalid="true">{previewCopy("Outline", "描边")}</Button
		>
		<Button size="sm" variant="ghost" aria-invalid="true">{previewCopy("Ghost", "无底色")}</Button>
		<Button size="sm" variant="destructive" aria-invalid="true"
			>{previewCopy("Destructive", "危险操作")}</Button
		>
		<Button size="sm" variant="link" aria-invalid="true">{previewCopy("Link", "链接")}</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button aria-invalid="true">{previewCopy("Default", "默认")}</Button>
		<Button variant="secondary" aria-invalid="true">{previewCopy("Secondary", "次要")}</Button>
		<Button variant="outline" aria-invalid="true">{previewCopy("Outline", "描边")}</Button>
		<Button variant="ghost" aria-invalid="true">{previewCopy("Ghost", "无底色")}</Button>
		<Button variant="destructive" aria-invalid="true"
			>{previewCopy("Destructive", "危险操作")}</Button
		>
		<Button variant="link" aria-invalid="true">{previewCopy("Link", "链接")}</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="lg" aria-invalid="true">{previewCopy("Default", "默认")}</Button>
		<Button size="lg" variant="secondary" aria-invalid="true"
			>{previewCopy("Secondary", "次要")}</Button
		>
		<Button size="lg" variant="outline" aria-invalid="true">{previewCopy("Outline", "描边")}</Button
		>
		<Button size="lg" variant="ghost" aria-invalid="true">{previewCopy("Ghost", "无底色")}</Button>
		<Button size="lg" variant="destructive" aria-invalid="true"
			>{previewCopy("Destructive", "危险操作")}</Button
		>
		<Button size="lg" variant="link" aria-invalid="true">{previewCopy("Link", "链接")}</Button>
	</div>
</Example>
