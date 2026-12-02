<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		termsOfService: "Terms of Service",
		reviewTheTermsBeforeAcceptingThe: "Review the terms before accepting the agreement.",
		theseTermsGovernYourUseOf:
			"These terms govern your use of the workspace, including access to shared documents, project files, and collaboration tools.",
		youAreResponsibleForTheContent:
			"You are responsible for the content you upload and for ensuring that your team has the appropriate permissions to view or edit it.",
		weMayUpdateFeaturesOrLimits:
			"We may update features or limits as the service evolves. When those changes materially affect your workflow, we will notify your workspace administrators.",
		byContinuingYouAgreeToKeep:
			"By continuing, you agree to keep your account credentials secure and to follow your organization's acceptable use policies.",
		decline: "Decline",
		accept: "Accept",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Card.Root class="mx-auto w-full max-w-sm">
	<Card.Header>
		<Card.Title>{copy.termsOfService}</Card.Title>
		<Card.Description>{copy.reviewTheTermsBeforeAcceptingThe}</Card.Description>
	</Card.Header>
	<Card.Content class="-mb-(--card-spacing)">
		<div
			class="-mx-(--card-spacing) max-h-48 space-y-4 overflow-y-scroll border-t bg-muted/50 px-(--card-spacing) py-4 text-sm leading-relaxed"
		>
			<p>
				{copy.theseTermsGovernYourUseOf}
			</p>
			<p>
				{copy.youAreResponsibleForTheContent}
			</p>
			<p>
				{copy.weMayUpdateFeaturesOrLimits}
			</p>
			<p>
				{copy.byContinuingYouAgreeToKeep}
			</p>
		</div>
	</Card.Content>
	<Card.Footer class="justify-end gap-2">
		<Button variant="outline">{copy.decline}</Button>
		<Button>{copy.accept}</Button>
	</Card.Footer>
</Card.Root>
