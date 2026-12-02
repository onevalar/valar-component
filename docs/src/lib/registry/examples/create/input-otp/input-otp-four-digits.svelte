<script lang="ts">
	import { REGEXP_ONLY_DIGITS } from "bits-ui";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="4 Digits">
	<Field.Field>
		<Field.Label for="four-digits">{previewCopy("4 Digits", "4 位数字")}</Field.Label>
		<Field.Description
			>{previewCopy("Common pattern for PIN codes.", "常用于输入 PIN 码。")}</Field.Description
		>
		<InputOTP.Root id="four-digits" maxlength={4} pattern={REGEXP_ONLY_DIGITS}>
			{#snippet children({ cells })}
				<InputOTP.Group>
					{#each cells as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
			{/snippet}
		</InputOTP.Root>
	</Field.Field>
</Example>
