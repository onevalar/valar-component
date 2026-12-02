<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	const defaultCopy = {
		feedback: "Feedback",
		yourFeedbackHelpsUsImprove: "Your feedback helps us improve...",
		shareYourThoughtsAboutOurService: "Share your thoughts about our service.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Set class="w-full max-w-xs">
	<Field.Group>
		<Field.Field>
			<Field.Label for="feedback">{copy.feedback}</Field.Label>
			<Textarea id="feedback" placeholder={copy.yourFeedbackHelpsUsImprove} rows={4} />
			<Field.Description>{copy.shareYourThoughtsAboutOurService}</Field.Description>
		</Field.Field>
	</Field.Group>
</Field.Set>
