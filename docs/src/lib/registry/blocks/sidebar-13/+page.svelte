<script lang="ts">
	import SettingsDialog from "./components/settings-dialog.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="flex h-svh items-center justify-center">
	<SettingsDialog {chinese} />
</div>
