<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("000000");
</script>

<Example title="Invalid State">
	<Field.Field>
		<Field.Label for="invalid">{previewCopy("Invalid State", "无效状态")}</Field.Label>
		<Field.Description
			>{previewCopy(
				"Example showing the invalid error state.",
				"展示验证失败时的状态。"
			)}</Field.Description
		>
		<InputOTP.Root id="invalid" maxlength={6} bind:value>
			{#snippet children({ cells })}
				<InputOTP.Group>
					{#each cells.slice(0, 2) as cell (cell)}
						<InputOTP.Slot {cell} aria-invalid />
					{/each}
				</InputOTP.Group>
				<InputOTP.Separator />
				<InputOTP.Group>
					{#each cells.slice(2, 4) as cell (cell)}
						<InputOTP.Slot {cell} aria-invalid />
					{/each}
				</InputOTP.Group>
				<InputOTP.Separator />
				<InputOTP.Group>
					{#each cells.slice(4, 6) as cell (cell)}
						<InputOTP.Slot {cell} aria-invalid />
					{/each}
				</InputOTP.Group>
			{/snippet}
		</InputOTP.Root>
		<Field.Error
			errors={[{ message: previewCopy("Invalid code. Please try again.", "验证码无效，请重试。") }]}
		/>
	</Field.Field>
</Example>
