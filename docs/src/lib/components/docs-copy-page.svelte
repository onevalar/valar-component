<script lang="ts">
	import { page } from "$app/state";
	import CheckIcon from "@tabler/icons-svelte/icons/check";
	import ChevronDownIcon from "@tabler/icons-svelte/icons/chevron-down";
	import CopyIcon from "@tabler/icons-svelte/icons/copy";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { UseClipboard } from "$lib/hooks/use-clipboard.svelte.js";
	import { t } from "$lib/i18n/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { cn } from "$lib/utils.js";

	const pageUrl = $derived(page.url.origin + page.url.pathname);

	const menuItems = {
		markdown: Markdown,
	};

	const clipboard = new UseClipboard();

	let customAnchor = $state<HTMLElement | null>(null);

	type PropsType = Record<string, unknown>;

	async function copyPage() {
		const res = await fetch(`${pageUrl}.md`);
		const text = await res.text();
		await clipboard.copy(text);
	}
</script>

{#snippet Trigger({ props }: { props: PropsType })}
	<Button
		{...props}
		variant="secondary"
		size="icon-sm"
		aria-label={t("docs.copyPage")}
		class={props.class as string}
	>
		<ChevronDownIcon class="rotate-180 sm:rotate-0" />
	</Button>
{/snippet}

{#snippet Markdown({ props }: { props: PropsType })}
	<a {...props} href={`${pageUrl}.md`} target="_blank" rel="noopener noreferrer">
		<svg stroke-linejoin="round" viewBox="0 0 22 16">
			<path
				fill-rule="evenodd"
				clip-rule="evenodd"
				d="M19.5 2.25H2.5C1.80964 2.25 1.25 2.80964 1.25 3.5V12.5C1.25 13.1904 1.80964 13.75 2.5 13.75H19.5C20.1904 13.75 20.75 13.1904 20.75 12.5V3.5C20.75 2.80964 20.1904 2.25 19.5 2.25ZM2.5 1C1.11929 1 0 2.11929 0 3.5V12.5C0 13.8807 1.11929 15 2.5 15H19.5C20.8807 15 22 13.8807 22 12.5V3.5C22 2.11929 20.8807 1 19.5 1H2.5ZM3 4.5H4H4.25H4.6899L4.98715 4.82428L7 7.02011L9.01285 4.82428L9.3101 4.5H9.75H10H11V5.5V11.5H9V7.79807L7.73715 9.17572L7 9.97989L6.26285 9.17572L5 7.79807V11.5H3V5.5V4.5ZM15 8V4.5H17V8H19.5L17 10.5L16 11.5L15 10.5L12.5 8H15Z"
				fill="currentColor"
			/>
		</svg>
		{t("docs.viewAsMarkdown")}
	</a>
{/snippet}

<Popover.Root>
	<ButtonGroup.Root bind:ref={customAnchor} variant="pill" class="relative" data-llm-ignore>
		<Button variant="secondary" size="sm" onclick={copyPage}>
			{#if clipboard.copied}
				<CheckIcon />
			{:else}
				<CopyIcon />
			{/if}
			{t("docs.copyPage")}
		</Button>
		<ButtonGroup.Separator />
		<DropdownMenu.Root>
			<DropdownMenu.Trigger class="hidden rounded-e-full! sm:flex">
				{#snippet child({ props })}
					{@render Trigger({ props })}
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="w-max">
				{#each Object.entries(menuItems) as [key, value] (key)}
					<DropdownMenu.Item>
						{#snippet child({ props })}
							{@render value({
								props: {
									...props,
									class: cn(props.class as string, "whitespace-nowrap"),
								},
							})}
						{/snippet}
					</DropdownMenu.Item>
				{/each}
			</DropdownMenu.Content>
		</DropdownMenu.Root>
		<Popover.Trigger class="flex sm:hidden">
			{#snippet child({ props })}
				{@render Trigger({ props })}
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-52 p-1" align="start" {customAnchor}>
			{#each Object.entries(menuItems) as [key, value] (key)}
				{@render value({
					props: {
						class: cn(
							buttonVariants({
								variant: "ghost",
								size: "lg",
							}),
							"*:[svg]:text-muted-foreground w-full justify-start whitespace-nowrap text-base font-normal"
						),
					},
				})}
			{/each}
		</Popover.Content>
	</ButtonGroup.Root>
</Popover.Root>
