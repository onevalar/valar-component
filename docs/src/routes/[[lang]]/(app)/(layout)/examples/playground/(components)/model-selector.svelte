<script lang="ts">
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import { useId } from "bits-ui";
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import ModelItem from "./model-item.svelte";
	import { copy } from "../../copy.js";
	import type { Model, ModelType } from "../(data)/models.js";

	let { types, models }: { types: ModelType[]; models: Model[] } = $props();

	let selectedModel = $derived(models[0]);
	let peekedModel = $state<Model | undefined>();
	let open = $state(false);

	let value = $state("");

	const selectedValue = $derived(
		models.find((f) => f.id === value)?.name ?? copy("Select a model...", "选择模型…")
	);

	// We want to refocus the trigger button when the user selects
	// an item from the list so users can continue navigating the
	// rest of the form with the keyboard.
	function closeAndFocusTrigger(triggerId: string) {
		open = false;
		tick().then(() => {
			document.getElementById(triggerId)?.focus();
		});
	}

	function onPopoverOpenChange(open: boolean) {
		if (open) {
			peekedModel = selectedModel;
		} else {
			peekedModel = undefined;
		}
	}

	const hoverCardIsOpen = $derived(open && peekedModel !== undefined);
	let triggerId = useId();

	function handlePeek(model: Model) {
		if (peekedModel === undefined) {
			if (!open) return;
			peekedModel = model;
			return;
		}
		peekedModel = model;
	}

	function onPopoverOutsideClick() {
		peekedModel = undefined;
	}
</script>

<div class="grid gap-2">
	<HoverCard.Root openDelay={200}>
		<HoverCard.Trigger>
			{#snippet child({ props })}
				<div {...props}>
					<Label for={triggerId}>{copy("Model", "模型")}</Label>
				</div>
			{/snippet}
		</HoverCard.Trigger>
		<HoverCard.Content class="w-[260px] text-sm" align="start" side="left">
			{copy(
				"The model which will generate the completion. Some models are suitable for natural language tasks, others specialize in code. Learn more.",
				"选择用于生成补全内容的模型。有些模型适合自然语言任务，另一些则专注于代码。"
			)}
		</HoverCard.Content>
	</HoverCard.Root>

	<Popover.Root bind:open onOpenChange={onPopoverOpenChange}>
		<Popover.Trigger
			class={buttonVariants({ variant: "outline", class: "w-[200px] justify-between" })}
			role="combobox"
			aria-expanded={open}
			id={triggerId}
		>
			{selectedValue}
			<ChevronsUpDownIcon class="opacity-50" />
		</Popover.Trigger>
		<Popover.Content class="w-[250px] p-0" onInteractOutside={onPopoverOutsideClick}>
			<HoverCard.Root open={hoverCardIsOpen} openDelay={0}>
				<HoverCard.Content
					interactOutsideBehavior="ignore"
					class="-ms-2 min-h-[280px]"
					side="left"
					align="start"
				>
					{#if peekedModel && hoverCardIsOpen}
						<div class="grid gap-2">
							<h4 class="leading-none font-medium">
								{peekedModel.name}
							</h4>
							<div class="text-sm text-muted-foreground">
								{peekedModel.description}
							</div>
							{#if peekedModel.strengths}
								<div class="mt-4 grid gap-2">
									<h5 class="text-sm leading-none font-medium">{copy("Strengths", "擅长领域")}</h5>
									<ul class="text-sm text-muted-foreground">
										{peekedModel.strengths}
									</ul>
								</div>
							{/if}
						</div>
					{/if}
				</HoverCard.Content>
				<Command.Root loop>
					<Command.Input placeholder={copy("Search Models....", "搜索模型…")} />
					<Command.List class="h-(--bits-command-list-height) max-h-[400px]">
						<Command.Empty>{copy("No models found.", "未找到模型。")}</Command.Empty>
						{#each types as type (type)}
							<Command.Group heading={type}>
								{#each models.filter((model) => model.type === type) as model (model.id)}
									<HoverCard.Trigger>
										{#snippet child({ props })}
											<div {...props} role="button" tabindex={0}>
												<ModelItem
													{model}
													onSelect={() => {
														value = model.id;
														closeAndFocusTrigger(triggerId);
													}}
													onPeek={() => {
														handlePeek(model);
													}}
													isSelected={value === model.id}
												/>
											</div>
										{/snippet}
									</HoverCard.Trigger>
								{/each}
							</Command.Group>
						{/each}
					</Command.List>
				</Command.Root>
			</HoverCard.Root>
		</Popover.Content>
	</Popover.Root>
</div>
