<script lang="ts">
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { t } from "$lib/i18n/index.js";
	import { editorLabel } from "$lib/i18n/preview-labels.js";
	import { RADII, type RadiusValue } from "$lib/registry/config.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { IsMobile } from "$lib/registry/hooks/is-mobile.svelte.js";
	import * as Picker from "./picker/index.js";
	import LockButton from "./lock-button.svelte";

	type Props = {
		submenu?: boolean;
	};

	let { submenu = false }: Props = $props();

	const designSystem = useDesignSystem();

	const selectedRadiusName = $derived(designSystem.radius);

	const currentRadius = $derived(
		RADII.find((radius) => radius.name === selectedRadiusName) ?? RADII[0]
	);

	const isMobile = new IsMobile();
</script>

<div class="group/picker relative">
	<Picker.Root {submenu}>
		<Picker.Trigger {submenu}>
			<div class="flex flex-col justify-start text-left">
				<div class="text-xs text-muted-foreground">{t("create.radius")}</div>
				<div class="text-sm font-medium text-foreground">
					{editorLabel(currentRadius?.label)}
				</div>
			</div>
			<div
				class="pointer-events-none absolute top-1/2 right-4 flex size-4 -translate-y-1/2 items-center justify-center text-base text-foreground select-none"
			>
				<div
					class="size-4 border-t-2 border-r-2 border-current transition-all"
					style="border-top-right-radius: {currentRadius?.value};"
				></div>
			</div>
		</Picker.Trigger>
		<Picker.Content
			side={isMobile.current ? "top" : submenu ? "left" : "right"}
			align={isMobile.current ? "center" : "start"}
			sideOffset={submenu ? 5 : 20}
			{submenu}
		>
			<Picker.RadioGroup
				bind:value={
					() => selectedRadiusName,
					(value) => {
						designSystem.radius = value as RadiusValue;
					}
				}
			>
				<Picker.Group>
					{#each RADII as radius (radius.name)}
						{#if radius.name === "default"}
							<Picker.RadioItem value={radius.name} closeOnSelect={false}>
								<div class="flex flex-col justify-start pointer-coarse:gap-1">
									<div>{editorLabel(radius.label)}</div>
									<div class="text-xs text-muted-foreground pointer-coarse:text-sm">
										{previewCopy("Use radius from style", "使用风格的默认圆角")}
									</div>
								</div>
							</Picker.RadioItem>
							<Picker.Separator />
						{:else}
							<Picker.RadioItem value={radius.name} closeOnSelect={false}>
								{editorLabel(radius.label)}
							</Picker.RadioItem>
						{/if}
					{/each}
				</Picker.Group>
			</Picker.RadioGroup>
		</Picker.Content>
	</Picker.Root>
	<LockButton prop="radius" class="absolute top-1/2 right-10 -translate-y-1/2" />
</div>
