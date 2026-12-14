<script lang="ts">
	import { Rating } from "$lib/registry/ui/rating/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let {
		feedback = "Feedback",
		save = "Save",
		reset = "Reset",
		previous = "Read only",
		inactive = "Disabled",
	} = $props();
	let value = $state(3),
		saved = $state("");
</script>

<form
	class="grid gap-3 rounded-lg border p-4 text-sm"
	onreset={() => (saved = "")}
	onsubmit={(e) => {
		e.preventDefault();
		saved = String(new FormData(e.currentTarget).get("score"));
	}}
>
	{feedback}
	<Rating name="score" label={feedback} bind:value />
	<div class="flex gap-2">
		<Button type="submit" variant="secondary">{save}</Button>
		<Button type="reset" variant="outline">{reset}</Button>
	</div>
	<output>{saved}</output>
	{previous}<Rating label={previous} name="previous" value={4} readOnly />
	{inactive}<Rating label={inactive} name="inactive" value={2} disabled />
</form>
