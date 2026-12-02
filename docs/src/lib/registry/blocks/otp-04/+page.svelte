<script lang="ts">
	import OTPForm from "./components/otp-form.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<div class="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
	<div class="w-full max-w-sm md:max-w-3xl">
		<OTPForm {chinese} />
	</div>
</div>
