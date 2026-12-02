<script lang="ts">
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		editProfile = "Edit profile",
		makeChangesToYourProfile = "Make changes to your profile here. Click save when you're done.",
		sampleParagraph = "Your profile helps teammates recognize you in the workspace. Choose a display name they know and add a short introduction about your role, the projects you work on, and the best way to reach you. Review these details when your role changes so people know whom to contact.",
		saveChanges = "Save changes",
		cancel = "Cancel",
		leftLabel = "left",
		rightLabel = "right",
		topLabel = "top",
		bottomLabel = "bottom",
		closeLabel = "Close",
	} = $props();

	const SHEET_SIDES = ["top", "right", "bottom", "left"] as const;
	const sideLabels = $derived({
		left: leftLabel,
		right: rightLabel,
		top: topLabel,
		bottom: bottomLabel,
	});
</script>

<div class="flex flex-wrap gap-2">
	{#each SHEET_SIDES as side (side)}
		<Sheet.Root>
			<Sheet.Trigger class={buttonVariants({ variant: "outline", class: "capitalize" })}>
				{sideLabels[side]}
			</Sheet.Trigger>
			<Sheet.Content
				{closeLabel}
				{side}
				class="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]"
			>
				<Sheet.Header>
					<Sheet.Title>{editProfile}</Sheet.Title>
					<Sheet.Description>
						{makeChangesToYourProfile}
					</Sheet.Description>
				</Sheet.Header>
				<div class="no-scrollbar overflow-y-auto px-4">
					{#each { length: 10 } as _, index (index)}
						<p class="mb-2 leading-relaxed">
							{sampleParagraph}
						</p>
					{/each}
				</div>
				<Sheet.Footer>
					<Button type="submit">{saveChanges}</Button>
					<Sheet.Close class={buttonVariants({ variant: "outline" })}>{cancel}</Sheet.Close>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	{/each}
</div>
