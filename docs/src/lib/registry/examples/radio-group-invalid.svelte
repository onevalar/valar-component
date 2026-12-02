<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";

	let {
		smsOnly = "SMS only",
		emailOnly = "Email only",
		bothEmailSMS = "Both Email & SMS",
		notificationPreferences = "Notification Preferences",
		chooseHowYouWantToReceive = "Choose how you want to receive notifications.",
	} = $props();
</script>

<Field.Set class="w-full max-w-xs">
	<Field.Legend variant="label">{notificationPreferences}</Field.Legend>
	<Field.Description>{chooseHowYouWantToReceive}</Field.Description>
	<RadioGroup.Root value="email">
		<Field.Field orientation="horizontal" data-invalid>
			<RadioGroup.Item value="email" id="invalid-email" aria-invalid />
			<Field.Label for="invalid-email" class="font-normal">{emailOnly}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal" data-invalid>
			<RadioGroup.Item value="sms" id="invalid-sms" aria-invalid />
			<Field.Label for="invalid-sms" class="font-normal">{smsOnly}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal" data-invalid>
			<RadioGroup.Item value="both" id="invalid-both" aria-invalid />
			<Field.Label for="invalid-both" class="font-normal">{bothEmailSMS}</Field.Label>
		</Field.Field>
	</RadioGroup.Root>
</Field.Set>
