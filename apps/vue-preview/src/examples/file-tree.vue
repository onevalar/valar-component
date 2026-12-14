<script setup lang="ts">
import { FileTree } from "@valar/vue-ui/file-tree";
import { ref } from "vue";
const result = ref("");
const locale = new URLSearchParams(location.search).get("lang") ?? "en";
</script>
<template>
	<div class="w-full max-w-sm text-sm">
		<FileTree
			:locale="locale"
			selectionMode="multiple"
			:items="[
				{
					id: 'src',
					label: 'src',
					children: [
						{
							id: 'ui',
							label: 'ui',
							children: [
								{ id: 'a', label: 'Button.tsx' },
								{ id: 'b', label: 'Locked.ts', disabled: true },
								{ id: 'c', label: 'Input.tsx' },
							],
						},
					],
				},
				{ id: 'readme', label: 'README.md' },
			]"
			@select-change="(value) => (result = value.join(', '))"
		/><output>{{ result }}</output>
	</div>
</template>
