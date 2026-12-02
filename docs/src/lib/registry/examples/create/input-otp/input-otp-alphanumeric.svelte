<script lang="ts">
	import { REGEXP_ONLY_DIGITS_AND_CHARS } from "bits-ui";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Alphanumeric">
	<Field.Field>
		<Field.Label for="alphanumeric">{previewCopy("Alphanumeric", "字母与数字")}</Field.Label>
		<Field.Description
			>{previewCopy("Accepts both letters and numbers.", "支持输入字母和数字。")}</Field.Description
		>
		<InputOTP.Root id="alphanumeric" maxlength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
			{#snippet children({ cells })}
				<InputOTP.Group>
					{#each cells.slice(0, 3) as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
				<InputOTP.Separator />
				<InputOTP.Group>
					{#each cells.slice(3, 6) as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
			{/snippet}
		</InputOTP.Root>
	</Field.Field>
</Example>
