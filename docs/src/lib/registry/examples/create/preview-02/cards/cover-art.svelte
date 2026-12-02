<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let fileInput: HTMLInputElement | undefined = $state();

	function openPicker() {
		fileInput?.click();
	}
</script>

<Card.Root>
	<Card.Content class="flex flex-col gap-3">
		<Label
			for="cover-art"
			class="text-center text-xs font-normal tracking-wider text-muted-foreground uppercase"
		>
			{previewCopy("Cover Art", "封面")}
		</Label>
		<Item.Root class="aspect-square" variant="outline">
			<label for="cover-art" class="flex size-full cursor-pointer items-center justify-center">
				<IconPlaceholder
					lucide="ImageIcon"
					tabler="IconPhoto"
					hugeicons="Image01Icon"
					phosphor="ImageIcon"
					remixicon="RiImageLine"
					class="size-10 text-muted-foreground/50"
				/>
			</label>
		</Item.Root>
		<input
			id="cover-art"
			bind:this={fileInput}
			type="file"
			accept="image/jpeg,image/png"
			class="sr-only"
		/>
	</Card.Content>
	<Card.Footer class="flex-col gap-2">
		<Button variant="secondary" class="w-full" type="button" onclick={openPicker}
			>{previewCopy("Upload Artwork", "上传封面")}</Button
		>
		<Card.Description class="text-center text-xs">
			{previewCopy("Minimum 3000 × 3000px", "至少 3000 × 3000 像素")}
			<br />
			{previewCopy("JPEG or PNG only", "仅支持 JPEG 或 PNG")}
		</Card.Description>
	</Card.Footer>
</Card.Root>
