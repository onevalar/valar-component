<script lang="ts">
	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="w-full text-end">{chinese ? "目标" : "Target"}</div>
