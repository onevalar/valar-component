<script lang="ts">
	import LoginForm from "./components/login-form.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="flex h-screen w-full items-center justify-center px-4">
	<LoginForm {chinese} />
</div>
