<script lang="ts">
	import SignupForm from "./components/signup-form.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
	<div class="w-full max-w-sm md:max-w-4xl">
		<SignupForm {chinese} />
	</div>
</div>
