<script lang="ts">
	import { FileTree } from "$lib/registry/ui/file-tree/index.js";
	let { locale = "en" } = $props();
	let result = $state("");
</script>

<div class="w-full max-w-sm text-sm">
	<FileTree
		{locale}
		selectionMode="multiple"
		items={[
			{
				id: "src",
				label: "src",
				children: [
					{
						id: "ui",
						label: "ui",
						children: [
							{ id: "a", label: "Button.tsx" },
							{ id: "b", label: "Locked.ts", disabled: true },
							{ id: "c", label: "Input.tsx" },
						],
					},
				],
			},
			{ id: "readme", label: "README.md" },
		]}
		onSelectChange={(value) => (result = value.join(", "))}
	/><output>{result}</output>
</div>
