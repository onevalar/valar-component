<script lang="ts">
	import Metadata from "$lib/components/metadata.svelte";
	import TokenEditor from "$lib/features/workbench/token-editor.svelte";
	import { wb } from "$lib/features/workbench/copy.js";
</script>

<Metadata
	title={wb("主题设计", "Theme Studio")}
	description={wb(
		"在多个真实组件与场景中预览并编辑 Valar 的全局主题。",
		"Edit the global Valar theme across live components and scenes."
	)}
/>
<TokenEditor />
