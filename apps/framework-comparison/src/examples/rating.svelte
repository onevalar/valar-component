<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { Rating } from "@valar/svelte-ui/rating";
	let { chinese = false } = $props();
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
	{chinese ? "反馈" : "Feedback"}
	<Rating name="score" label={chinese ? "评分" : "Rating"} bind:value />
	<div class="flex gap-2">
		<Button type="submit" variant="secondary">{chinese ? "保存" : "Save"}</Button><Button type="reset" variant="outline"
			>{chinese ? "重置" : "Reset"}</Button
		>
	</div>
	<output>{saved}</output>
	{chinese ? "只读" : "Read only"}<Rating
		label={chinese ? "只读" : "Read only"}
		name="previous"
		value={4}
		readOnly
	/>
	{chinese ? "禁用" : "Disabled"}<Rating
		label={chinese ? "禁用" : "Disabled"}
		name="inactive"
		value={2}
		disabled
	/>
</form>
