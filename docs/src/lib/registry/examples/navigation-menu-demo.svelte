<script lang="ts">
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import CircleDashedIcon from "@lucide/svelte/icons/circle-dashed";
	import * as NavigationMenu from "$lib/registry/ui/navigation-menu/index.js";
	import { navigationMenuTriggerStyle } from "$lib/registry/ui/navigation-menu/navigation-menu-trigger.svelte";

	let {
		docsBase = "/docs",
		navigationLabel = "Main navigation",
		tabsText = "Tabs",
		withIcon = "With Icon",
		tooltipText = "Tooltip",
		componentsText = "Components",
		progressText = "Progress",
		typography = "Typography",
		hoverCard = "Hover Card",
		docsText = "Docs",
		scrollArea = "Scroll-area",
		introduction = "Introduction",
		installation = "Installation",
		alertDialog = "Alert Dialog",
		gettingStarted = "Getting started",
		done = "Done",
		toDo = "To Do",
		backlog = "Backlog",
		visuallyOrSemanticallySeparatesContent = "Visually or semantically separates content.",
		stylesForHeadingsParagraphsListsEtc = "Styles for headings, paragraphs, lists...etc",
		reUsableComponentsBuiltWithTailwind = "Re-usable components built with Tailwind CSS.",
		howToInstallDependenciesAndStructure = "How to install dependencies and structure your app.",
		forSightedUsersToPreviewContent = "For sighted users to preview content available behind a link.",
		aModalDialogThatInterruptsThe = "A modal dialog that interrupts the user with important content and expects a response.",
		aSetOfLayeredSectionsOf = "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
		displaysAnIndicatorShowingTheCompletion = "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
		aPopupThatDisplaysInformationRelated = "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
	} = $props();

	const components: { title: string; href: string; description: string }[] = $derived([
		{
			title: alertDialog,
			href: "/docs/components/alert-dialog",
			description: aModalDialogThatInterruptsThe,
		},
		{
			title: hoverCard,
			href: "/docs/components/hover-card",
			description: forSightedUsersToPreviewContent,
		},
		{
			title: progressText,
			href: "/docs/components/progress",
			description: displaysAnIndicatorShowingTheCompletion,
		},
		{
			title: scrollArea,
			href: "/docs/components/scroll-area",
			description: visuallyOrSemanticallySeparatesContent,
		},
		{
			title: tabsText,
			href: "/docs/components/tabs",
			description: aSetOfLayeredSectionsOf,
		},
		{
			title: tooltipText,
			href: "/docs/components/tooltip",
			description: aPopupThatDisplaysInformationRelated,
		},
	]);
</script>

{#snippet ListItem({ title, content, href }: { title: string; content: string; href: string })}
	<li>
		<NavigationMenu.Link href={docsBase + href.slice("/docs".length)}>
			<div class="flex flex-col gap-1 text-sm">
				<div class="leading-none font-medium">{title}</div>
				<div class="line-clamp-2 text-muted-foreground">{content}</div>
			</div>
		</NavigationMenu.Link>
	</li>
{/snippet}

{#snippet componentLinks()}
	{#each components as component (component.title)}
		{@render ListItem({
			title: component.title,
			href: component.href,
			content: component.description,
		})}
	{/each}
{/snippet}

<NavigationMenu.Root
	aria-label={navigationLabel}
	class="@container mx-auto w-full max-w-full min-w-0"
>
	<NavigationMenu.List class="flex-wrap">
		<NavigationMenu.Item>
			<NavigationMenu.Trigger>{gettingStarted}</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<ul class="w-96 max-w-[calc(100cqi-2rem)]">
					{@render ListItem({
						href: "/docs",
						title: introduction,
						content: reUsableComponentsBuiltWithTailwind,
					})}
					{@render ListItem({
						href: "/docs/installation",
						title: installation,
						content: howToInstallDependenciesAndStructure,
					})}
					{@render ListItem({
						href: "/docs/components/typography",
						title: typography,
						content: stylesForHeadingsParagraphsListsEtc,
					})}
				</ul>
				<ul aria-label={componentsText} class="w-96 max-w-[calc(100cqi-2rem)] md:hidden">
					{@render componentLinks()}
				</ul>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item class="hidden md:flex">
			<NavigationMenu.Trigger>{componentsText}</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<ul class="grid w-[500px] max-w-[calc(100cqi-2rem)] gap-2 lg:w-[600px] @md:grid-cols-2">
					{@render componentLinks()}
				</ul>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item>
			<NavigationMenu.Trigger>{withIcon}</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<ul class="grid w-[200px]">
					<li>
						<NavigationMenu.Link href="##" class="flex-row items-center gap-2">
							<CircleAlertIcon />
							{backlog}
						</NavigationMenu.Link>
						<NavigationMenu.Link href="##" class="flex-row items-center gap-2">
							<CircleDashedIcon />
							{toDo}
						</NavigationMenu.Link>
						<NavigationMenu.Link href="##" class="flex-row items-center gap-2">
							<CircleCheckIcon />
							{done}
						</NavigationMenu.Link>
					</li>
				</ul>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item>
			<NavigationMenu.Link href={docsBase} class={navigationMenuTriggerStyle()}>
				{docsText}
			</NavigationMenu.Link>
		</NavigationMenu.Item>
	</NavigationMenu.List>
</NavigationMenu.Root>
