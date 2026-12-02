<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";

	let {
		defaultText = "Default",
		compact = "Compact",
		comfortable = "Comfortable",
		moreSpaceBetweenElements = "More space between elements.",
		minimalSpacingForDenseLayouts = "Minimal spacing for dense layouts.",
		standardSpacingForMostUseCases = "Standard spacing for most use cases.",
	} = $props();
</script>

<RadioGroup.Root value="comfortable" class="w-fit">
	<Field.Field orientation="horizontal">
		<RadioGroup.Item value="default" id="desc-r1" />
		<Field.Content>
			<Field.Label for="desc-r1">{defaultText}</Field.Label>
			<Field.Description>{standardSpacingForMostUseCases}</Field.Description>
		</Field.Content>
	</Field.Field>
	<Field.Field orientation="horizontal">
		<RadioGroup.Item value="comfortable" id="desc-r2" />
		<Field.Content>
			<Field.Label for="desc-r2">{comfortable}</Field.Label>
			<Field.Description>{moreSpaceBetweenElements}</Field.Description>
		</Field.Content>
	</Field.Field>
	<Field.Field orientation="horizontal">
		<RadioGroup.Item value="compact" id="desc-r3" />
		<Field.Content>
			<Field.Label for="desc-r3">{compact}</Field.Label>
			<Field.Description>{minimalSpacingForDenseLayouts}</Field.Description>
		</Field.Content>
	</Field.Field>
</RadioGroup.Root>
