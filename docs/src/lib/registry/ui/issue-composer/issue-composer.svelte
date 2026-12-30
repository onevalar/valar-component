<script lang="ts">
	import { tick } from "svelte";
	import * as Command from "$lib/registry/ui/command/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import IssueGlyph from "./issue-glyph.svelte";
	import { issueLabels, priorities, statuses, type IssueDraft } from "./issue-options.js";

	let {
		open = $bindable(false),
		chinese = false,
		workspace = "Valar",
		autoFocusTitle = true,
		onCreate,
		returnFocus,
	}: {
		open?: boolean;
		chinese?: boolean;
		workspace?: string;
		/** Disable for a passive embedded preview that opens before user interaction. */
		autoFocusTitle?: boolean;
		onCreate: (draft: IssueDraft) => void;
		returnFocus?: () => HTMLElement | null;
	} = $props();

	const id = $props.id();
	const surfaceId = `${id}-surface`;
	const portal = { to: `[id="${id}"]` };
	const menuPortal = { to: `[id="${surfaceId}"]` };
	const text = (zh: string, en: string) => (chinese ? zh : en);
	const label = (key: keyof typeof issueLabels) => issueLabels[key][chinese ? 0 : 1];
	const fields = ["status", "priority"] as const;
	type Field = (typeof fields)[number];
	const options = { status: statuses, priority: priorities };
	const iconButton =
		"composer-tool inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-transparent p-0 text-foreground hover:bg-accent focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring motion-reduce:transition-none";
	const editorField =
		"rounded-none border-0 bg-transparent! px-0 text-foreground ring-0! shadow-none! focus:outline-none! focus-visible:outline-none! placeholder:text-(--composer-placeholder) transition-none";
	const tokens = `
		--composer-surface: var(--issue-composer-surface, var(--valar-theme-card, light-dark(lch(100% 0 282), lch(9.232% .85 272))));
		--composer-accent: var(--valar-theme-primary, light-dark(lch(46% 70 267), lch(48% 72 267)));
		--composer-padding: var(--issue-composer-padding, 19px);
		--composer-placeholder: var(--issue-composer-placeholder, light-dark(lch(57% 1.25 282), lch(42% 1.2 272)));
		--composer-chip: var(--issue-composer-chip-bg, light-dark(white, lch(13.861% 1.139 272)));
		--foreground: var(--valar-theme-foreground, light-dark(lch(9.794% 0 282), white));
		--muted-foreground: var(--valar-theme-muted-foreground, light-dark(lch(39.176% 1.25 282), lch(61.803% 1.2 272)));
		--border: var(--valar-theme-border, light-dark(lch(89% .5 282), lch(22% .85 272)));
		--popover: var(--valar-theme-popover, light-dark(white, lch(16.433% 1.3 272)));
		--popover-foreground: var(--foreground);
		--accent: var(--valar-theme-accent, light-dark(lch(94.854% .5 282), lch(24% 1.3 272)));
		--accent-foreground: var(--foreground);
		--muted: var(--accent);
		--ring: var(--issue-composer-focus-color, var(--composer-accent));
		--settings-focus: var(--ring);
		--settings-switch-on: var(--composer-accent);
		--settings-switch-off: light-dark(lch(86.75% .5 282), lch(25.69% 1.975 272));
	`;

	let title = $state("");
	let description = $state("");
	let status = $state<IssueDraft["status"]>("backlog");
	let priority = $state<IssueDraft["priority"]>("none");
	let attachments = $state<File[]>([]);
	let createMore = $state(false);
	let expanded = $state(false);
	let invalidTitle = $state(false);
	let activeMenu = $state<Field>();
	let titleInput = $state<HTMLInputElement | null>(null);
	let menuInput = $state<HTMLInputElement | null>(null);
	let fileInput: HTMLInputElement;

	$effect(() => {
		if (open) {
			expanded = false;
			invalidTitle = false;
		} else activeMenu = undefined;
	});

	function setMenu(field: Field, isOpen: boolean) {
		if (isOpen) activeMenu = field;
		else if (activeMenu === field) activeMenu = undefined;
	}

	function selectOption(field: Field, index: number) {
		if (field === "status") status = statuses[index];
		else priority = priorities[index];
		activeMenu = undefined;
	}

	function pickWithNumber(event: KeyboardEvent, field: Field) {
		if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey || menuInput?.value)
			return;
		if (!/^\d$/.test(event.key)) return;
		const index = Number(event.key) - (field === "status" ? 1 : 0);
		if (index < 0 || index >= options[field].length) return;
		event.preventDefault();
		selectOption(field, index);
	}

	function addFiles(event: Event & { currentTarget: HTMLInputElement }) {
		attachments = [...attachments, ...Array.from(event.currentTarget.files ?? [])];
		event.currentTarget.value = "";
	}

	async function createIssue(event: SubmitEvent) {
		event.preventDefault();
		const trimmedTitle = title.trim();
		if (!trimmedTitle) {
			invalidTitle = true;
			titleInput?.focus();
			return;
		}

		onCreate({
			title: trimmedTitle,
			description: description.trim(),
			status,
			priority,
			attachments: [...attachments],
		});
		title = "";
		description = "";
		attachments = [];
		invalidTitle = false;
		if (createMore) {
			await tick();
			titleInput?.focus();
		} else {
			status = "backlog";
			priority = "none";
			open = false;
		}
	}

	function handleSubmitShortcut(
		event: KeyboardEvent & { currentTarget: HTMLInputElement | HTMLTextAreaElement }
	) {
		if (
			event.key !== "Enter" ||
			!(event.metaKey || event.ctrlKey) ||
			event.isComposing ||
			activeMenu
		)
			return;
		event.preventDefault();
		if (!event.repeat) event.currentTarget.form?.requestSubmit();
	}
</script>

<div
	{id}
	data-slot="issue-composer"
	style={tokens}
	class="composer-scope [color-scheme:light] dark:[color-scheme:dark] motion-reduce:[&>[data-slot=dialog-overlay]]:animate-none!"
>
	<Tooltip.Provider delayDuration={500} skipDelayDuration={150}>
		<Dialog.Root bind:open>
			<Dialog.Content
				id={surfaceId}
				portalProps={portal}
				showCloseButton={false}
				data-expanded={expanded}
				class="composer-window flex translate-y-0 flex-col gap-0 overflow-hidden bg-(--composer-surface) p-0 text-foreground motion-reduce:animate-none! motion-reduce:transition-none motion-reduce:duration-0!"
				initialFocus={autoFocusTitle ? () => titleInput : "none"}
				onCloseAutoFocus={(event) => {
					const target = returnFocus?.();
					if (!target) return;
					event.preventDefault();
					target.focus();
				}}
			>
				<form
					class="composer-form flex min-h-0 flex-col motion-reduce:transition-none! motion-reduce:duration-0!"
					onsubmit={createIssue}
				>
					<header
						class="composer-header flex shrink-0 items-center justify-between gap-2 ps-(--composer-padding)"
					>
						<div class="composer-path flex min-w-0 items-center">
							<span
								class="composer-workspace max-w-32 truncate rounded-full border border-border px-2 py-0.5 text-xs leading-4 font-medium text-muted-foreground"
								>{workspace}</span
							>
							<IconPlaceholder
								lucide="ChevronRightIcon"
								tabler="IconChevronRight"
								hugeicons="ArrowRight01Icon"
								phosphor="CaretRightIcon"
								remixicon="RiArrowRightSLine"
								aria-hidden="true"
								class="size-3.5 shrink-0 text-muted-foreground rtl:rotate-180"
							/>
							<Dialog.Title class="composer-heading truncate text-[13px] leading-5 font-medium"
								>{text("新建问题", "New issue")}</Dialog.Title
							>
						</div>
						<Dialog.Description class="sr-only"
							>{text(
								"填写问题标题和描述，并选择状态和优先级。",
								"Write a title and description, then choose a status and priority."
							)}</Dialog.Description
						>
						<div class="composer-tools flex shrink-0 items-center">
							<Tooltip.Hint
								label={expanded
									? text("收起编辑区", "Collapse editor")
									: text("展开编辑区", "Expand editor")}
								portal={menuPortal}
								side="bottom"
							>
								{#snippet trigger({ props })}
									<Button
										{...props}
										type="button"
										variant="ghost"
										class={iconButton}
										aria-label={expanded
											? text("收起编辑区", "Collapse editor")
											: text("展开编辑区", "Expand editor")}
										aria-controls="{id}-editor"
										aria-expanded={expanded}
										onclick={() => (expanded = !expanded)}
									>
										{#if expanded}<IconPlaceholder
												lucide="MinimizeIcon"
												tabler="IconMinimize"
												hugeicons="ArrowShrinkIcon"
												phosphor="CornersInIcon"
												remixicon="RiContractUpDownLine"
												aria-hidden="true"
												class="size-4"
											/>{:else}<IconPlaceholder
												lucide="MaximizeIcon"
												tabler="IconBorderCorners"
												hugeicons="ArrowExpandIcon"
												phosphor="CornersOutIcon"
												remixicon="RiExpandUpDownLine"
												aria-hidden="true"
												class="size-4"
											/>{/if}
									</Button>
								{/snippet}
							</Tooltip.Hint>
							<Tooltip.Hint label={text("关闭", "Close")} portal={menuPortal} side="bottom">
								{#snippet trigger({ props })}
									<Dialog.Close {...props} class={iconButton} aria-label={text("关闭", "Close")}
										><IconPlaceholder
											lucide="XIcon"
											tabler="IconX"
											hugeicons="Cancel01Icon"
											phosphor="XIcon"
											remixicon="RiCloseLine"
											aria-hidden="true"
											class="size-4"
										/></Dialog.Close
									>
								{/snippet}
							</Tooltip.Hint>
						</div>
					</header>

					<ScrollArea
						class="composer-scroll min-h-0 flex-1"
						appearance="settings"
						type="hover"
						overscroll="contain"
					>
						<div
							id="{id}-editor"
							class="composer-editor flex flex-auto flex-col gap-[var(--issue-composer-editor-gap,6px)] px-(--composer-padding)"
						>
							<Input
								bind:ref={titleInput}
								bind:value={title}
								aria-label={text("标题", "Title")}
								aria-required="true"
								aria-invalid={invalidTitle}
								aria-describedby={invalidTitle ? `${id}-error` : undefined}
								placeholder={text("问题标题", "Issue title")}
								maxlength={160}
								oninput={() => (invalidTitle = false)}
								onkeydown={handleSubmitShortcut}
								class="composer-title {editorField} h-6 shrink-0 py-0 text-lg leading-6 font-semibold md:text-lg"
							/>
							{#if invalidTitle}
								<p
									id="{id}-error"
									role="alert"
									class="composer-error shrink-0 text-xs text-destructive"
								>
									{text("请输入问题标题。", "Enter an issue title.")}
								</p>
							{/if}
							<Textarea
								bind:value={description}
								aria-label={text("描述", "Description")}
								placeholder={text("添加描述…", "Add description…")}
								onkeydown={handleSubmitShortcut}
								rows={1}
								class="composer-description {editorField} field-sizing-content flex-auto resize-none overflow-hidden text-[15px] leading-[22.5px] font-[450] md:text-[15px]"
							/>
						</div>

						<div
							class="composer-options flex shrink-0 flex-wrap gap-[var(--issue-composer-options-gap,6px)]"
						>
							{#each fields as field (field)}
								{@const selected = field === "status" ? status : priority}
								<Popover.Root
									bind:open={() => activeMenu === field, (isOpen) => setMenu(field, isOpen)}
								>
									<Popover.Trigger
										aria-label={`${label(field)} · ${label(selected)}`}
										class="composer-choice inline-flex h-6 items-center gap-1.5 rounded-full border-[0.5px] border-border bg-(--composer-chip) ps-1.5 pe-2 text-xs leading-none font-medium text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring aria-expanded:bg-accent"
									>
										<IssueGlyph value={selected} />
										{selected === "none" ? label("priority") : label(selected)}
									</Popover.Trigger>
									<Popover.Content
										appearance="surface"
										portalProps={menuPortal}
										align="start"
										role="dialog"
										aria-label={label(field)}
										class="composer-menu gap-0 p-0"
										onOpenAutoFocus={async (event) => {
											event.preventDefault();
											await tick();
											menuInput?.focus();
										}}
									>
										<Command.Root value={label(selected)} class="rounded-[inherit] bg-transparent">
											<Command.Input
												bind:ref={menuInput}
												aria-label={text("搜索选项", "Search options")}
												placeholder={field === "status"
													? text("更改状态…", "Change status…")
													: text("更改优先级…", "Change priority…")}
												onkeydown={(event) => pickWithNumber(event, field)}
											/>
											<ScrollArea
												type="hover"
												appearance="settings"
												overscroll="contain"
												class="composer-list"
											>
												<Command.List class="max-h-none! overflow-visible! p-0!">
													<Command.Empty class="py-3 text-xs text-muted-foreground"
														>{text("没有匹配的选项", "No matching options")}</Command.Empty
													>
													{#each options[field] as option, index (option)}
														<Command.Item
															value={label(option)}
															data-checked={selected === option}
															aria-current={selected === option ? "true" : undefined}
															class="composer-row min-h-8 gap-2 px-2 py-0 text-[13px] font-[450]"
															onSelect={() => selectOption(field, index)}
														>
															<IssueGlyph value={option} />
															{label(option)}
															{#if selected !== option}<Command.Shortcut
																	>{index + (field === "status" ? 1 : 0)}</Command.Shortcut
																>{/if}
														</Command.Item>
													{/each}
												</Command.List>
											</ScrollArea>
										</Command.Root>
									</Popover.Content>
								</Popover.Root>
							{/each}
						</div>

						{#if attachments.length}
							<ScrollArea
								type="hover"
								appearance="settings"
								overscroll="contain"
								class="composer-files shrink-0"
							>
								<ul
									aria-label={text("附件", "Attachments")}
									class="composer-attachments flex flex-wrap px-(--composer-padding) pb-2"
								>
									{#each attachments as file, index (file)}
										<li
											class="composer-file inline-flex max-w-full min-w-0 items-center gap-1 border border-border text-xs"
										>
											<span class="truncate">{file.name}</span>
											<Button
												type="button"
												variant="ghost"
												size="icon-xs"
												aria-label={`${text("移除附件", "Remove attachment")} ${file.name}`}
												class="size-4 rounded-full p-0.5 text-muted-foreground hover:bg-accent"
												onclick={() =>
													(attachments = attachments.filter((_, item) => item !== index))}
												><IconPlaceholder
													lucide="XIcon"
													tabler="IconX"
													hugeicons="Cancel01Icon"
													phosphor="XIcon"
													remixicon="RiCloseLine"
													aria-hidden="true"
													class="size-3"
												/></Button
											>
										</li>
									{/each}
								</ul>
							</ScrollArea>
						{/if}
					</ScrollArea>
					<footer
						class="composer-footer flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border/60"
					>
						<input type="file" multiple hidden bind:this={fileInput} onchange={addFiles} />
						<Tooltip.Hint label={text("添加附件", "Add attachment")} portal={menuPortal} side="top">
							{#snippet trigger({ props })}
								<Button
									{...props}
									type="button"
									variant="ghost"
									size="icon-sm"
									class="rounded-full p-0 text-foreground"
									aria-label={text("添加附件", "Add attachment")}
									onclick={() => fileInput.click()}
									><IconPlaceholder
										lucide="PaperclipIcon"
										tabler="IconPaperclip"
										hugeicons="AttachmentIcon"
										phosphor="PaperclipIcon"
										remixicon="RiAttachmentLine"
										aria-hidden="true"
										class="size-3.5"
									/></Button
								>
							{/snippet}
						</Tooltip.Hint>
						<div class="composer-actions ms-auto flex min-w-0 flex-wrap items-center justify-end">
							<div class="composer-more flex items-center">
								<Switch
									id="{id}-more"
									bind:checked={createMore}
									size="sm"
									appearance="settings"
									class="shrink-0 after:inset-x-0 after:inset-y-0"
								/>
								<label
									for="{id}-more"
									class="cursor-pointer text-xs whitespace-nowrap text-muted-foreground"
									>{text("继续创建", "Create more")}</label
								>
							</div>
							<Button
								type="submit"
								size="sm"
								shape="pill"
								aria-keyshortcuts="Meta+Enter Control+Enter"
								class="composer-create h-7 bg-(--composer-accent) px-2.5 text-xs leading-none font-medium whitespace-nowrap text-white shadow-none hover:bg-(--composer-accent)/90"
								>{text("创建问题", "Create issue")}</Button
							>
						</div>
					</footer>
				</form>
			</Dialog.Content>
		</Dialog.Root>
	</Tooltip.Provider>
</div>

<style>
	/* The dialog and its menus portal into this scope, including in standalone installs. */
	.composer-scope :global([data-slot="dialog-overlay"]) {
		background: light-dark(
			rgb(0 0 0 / var(--issue-composer-light-dim, 25%)),
			rgb(0 0 0 / var(--issue-composer-dark-dim, 40%))
		) !important;
		backdrop-filter: blur(var(--issue-composer-blur, 0px)) !important;
		animation-duration: var(--issue-composer-open-duration, 100ms);
	}
	.composer-scope :global(.composer-window) {
		--height: min(
			max(
				var(--issue-composer-height, 262px),
				calc(
					var(--issue-composer-header-height, 56px) + var(--issue-composer-footer-height, 56px) +
						96px
				)
			),
			calc(100svh - 20px)
		);
		--top: var(--issue-composer-offset, 13svh);
		--expand: var(--issue-composer-expand-duration, 300ms);
		--curve: var(--issue-composer-easing, cubic-bezier(0.43, 0.07, 0.59, 0.94));
		width: calc(100% - 2 * var(--issue-composer-gutter, 12px));
		max-width: var(--issue-composer-width, 750px);
		max-height: calc(100svh - 16px);
		top: clamp(8px, var(--top), calc(100svh - var(--height) - 12px));
		border-radius: var(--issue-composer-radius, 21px);
		border-color: var(--issue-composer-border, var(--valar-dialog-border, var(--border)));
		border-width: var(--issue-composer-border-width, 0.5px);
		box-shadow: var(--issue-composer-shadow, 0 12px 36px #0003);
		transition:
			max-width var(--issue-composer-width-duration, 220ms) var(--curve),
			top var(--expand) var(--curve);
		animation-duration: var(--issue-composer-open-duration, 100ms);
	}
	.composer-scope :global(.composer-window[data-expanded="true"]) {
		--height: min(
			var(--issue-composer-expanded-ratio, 88svh),
			var(--issue-composer-expanded-height, 800px),
			calc(100svh - 20px)
		);
		--top: var(--issue-composer-expanded-offset, 6svh);
		max-width: var(--issue-composer-expanded-width, 820px);
	}
	.composer-form {
		height: var(--height);
		transition: height var(--expand) var(--curve);
	}
	.composer-header {
		height: var(--issue-composer-header-height, 56px);
		padding-inline-end: var(--issue-composer-header-end, 10px);
		background: var(--issue-composer-header-bg, transparent);
	}
	.composer-path {
		gap: var(--issue-composer-header-gap, 8px);
	}
	.composer-workspace {
		background: var(--issue-composer-workspace-bg, transparent);
		color: var(--issue-composer-workspace-color, var(--muted-foreground));
		border-radius: var(--issue-composer-workspace-radius, 9999px);
	}
	.composer-header :global(.composer-heading) {
		font-size: var(--issue-composer-header-size, 13px);
		color: var(--issue-composer-header-color, inherit);
	}
	.composer-tools {
		gap: var(--issue-composer-tool-gap, 0px);
	}
	.composer-tools :global(.composer-tool) {
		width: var(--issue-composer-tool-size, 32px);
		height: var(--issue-composer-tool-size, 32px);
	}
	.composer-tools :global(.composer-tool svg) {
		width: var(--issue-composer-tool-icon, 16px);
		height: var(--issue-composer-tool-icon, 16px);
	}

	/* Size the middle as one scrollable column. Keep the toolbar reachable even with
	   a long description, wrapped chips, validation errors and multiple file rows. */
	.composer-form :global(.composer-scroll > [data-slot="scroll-area-viewport"] > div) {
		display: flex !important;
		flex-direction: column;
		min-height: 100%;
	}
	.composer-editor {
		padding-top: var(--issue-composer-editor-top, 6px);
		flex-shrink: 0;
	}
	.composer-editor :global(.composer-title) {
		font-size: var(--issue-composer-title-size, var(--text-lg, 1.125rem));
		line-height: var(--issue-composer-title-leading, 24px);
		height: max(var(--issue-composer-title-height, 24px), 1lh);
		font-weight: var(--issue-composer-title-weight, 600);
		letter-spacing: var(--issue-composer-title-tracking, normal);
		color: var(--issue-composer-title-color, var(--foreground));
	}
	.composer-editor :global(.composer-description) {
		font-size: var(--issue-composer-description-size, 15px);
		line-height: var(--issue-composer-description-leading, 22.5px);
		font-weight: var(--issue-composer-description-weight, 450);
		letter-spacing: var(--issue-composer-description-tracking, normal);
		color: var(--issue-composer-description-color, var(--foreground));
		min-height: max(
			var(--issue-composer-description-min, 44px),
			calc(
				1lh + var(--issue-composer-description-top, 6px) +
					var(--issue-composer-description-bottom, 12px)
			)
		);
		padding-block: var(--issue-composer-description-top, 6px)
			var(--issue-composer-description-bottom, 12px);
		flex-shrink: 0;
	}
	.composer-editor :global(.composer-title[aria-invalid="true"]),
	.composer-error {
		color: var(--issue-composer-error-color, var(--destructive));
	}
	.composer-editor :global(:is(input, textarea)::placeholder) {
		color: var(--composer-placeholder);
	}
	.composer-editor :global(:is(input, textarea):focus) {
		caret-color: var(--issue-composer-focus-color, currentColor);
	}
	.composer-options {
		padding: var(--issue-composer-options-top, 6px) var(--issue-composer-options-x, 12px)
			var(--issue-composer-options-bottom, 8px);
		justify-content: var(--issue-composer-options-align, flex-start);
	}
	.composer-options :global(.composer-choice) {
		min-height: max(var(--issue-composer-chip-height, 24px), calc(1.25em + 4px));
		height: auto;
		max-width: 100%;
		padding-inline: var(--issue-composer-chip-start, 6px) var(--issue-composer-chip-end, 8px);
		gap: var(--issue-composer-chip-gap, 6px);
		color: var(--issue-composer-chip-color, var(--muted-foreground));
		font-size: var(--issue-composer-chip-size, var(--text-xs, 0.75rem));
		border-radius: var(--issue-composer-chip-radius, 9999px);
		border-color: var(--issue-composer-chip-border, var(--border));
	}
	.composer-options :global(.composer-choice > [aria-hidden="true"]) {
		--issue-glyph-unit: calc(var(--issue-composer-chip-icon, 14px) / 14);
		width: var(--issue-composer-chip-icon, 14px);
		height: var(--issue-composer-chip-icon, 14px);
	}
	.composer-options :global(.composer-choice:is(:hover, [aria-expanded="true"])) {
		background: var(--issue-composer-chip-hover, var(--accent));
		color: var(--foreground);
	}
	.composer-scope :global(.composer-menu) {
		width: min(var(--issue-composer-menu-width, 204px), calc(100vw - 24px));
		background: var(--issue-composer-menu-surface, var(--popover));
	}
	.composer-scope :global(.composer-list) {
		max-height: min(var(--issue-composer-menu-height, 192px), calc(100svh - 80px));
	}
	.composer-scope :global(.composer-list [data-slot="command-list"]) {
		padding: var(--issue-composer-menu-padding, 4px) !important;
	}
	.composer-scope :global(.composer-row) {
		min-height: var(--issue-composer-row-height, 32px);
		gap: var(--issue-composer-row-gap, 8px);
		border-radius: var(--issue-composer-row-radius, 7px) !important;
		font-size: var(--issue-composer-row-size, 13px);
	}

	.composer-form :global(.composer-files) {
		max-height: var(--issue-composer-files-height, 64px);
	}
	.composer-attachments {
		gap: var(--issue-composer-files-gap, 4px);
	}
	.composer-file {
		height: var(--issue-composer-file-height, 24px);
		padding-inline: var(--issue-composer-file-padding, 8px);
		border-radius: var(--issue-composer-file-radius, 9999px);
		background: var(--issue-composer-file-bg, transparent);
	}
	.composer-footer {
		min-height: var(--issue-composer-footer-height, 56px);
		padding-inline: var(--issue-composer-footer-start, 12px) var(--issue-composer-footer-end, 15px);
		padding-block: 4px;
		background: var(--issue-composer-footer-bg, transparent);
		border-top-width: var(--issue-composer-footer-rule, var(--border-width, 1px));
		border-color: var(
			--issue-composer-footer-line,
			color-mix(in oklab, var(--border) 60%, transparent)
		);
	}
	.composer-actions {
		gap: var(--issue-composer-action-gap, 12px);
	}
	.composer-more {
		gap: var(--issue-composer-switch-gap, 6px);
	}
	.composer-more label {
		color: var(--issue-composer-switch-label, var(--muted-foreground));
	}
	.composer-actions :global(.composer-create) {
		min-height: max(var(--issue-composer-submit-height, 28px), calc(1.25em + 4px));
		height: auto;
		max-width: 100%;
		white-space: normal;
		padding-inline: var(--issue-composer-submit-padding, 10px);
		font-size: var(--issue-composer-submit-size, var(--text-xs, 0.75rem));
		font-weight: var(--issue-composer-submit-weight, 500);
		color: var(--issue-composer-submit-color, white);
		background: var(--issue-composer-submit-bg, var(--composer-accent));
	}
	.composer-actions :global(.composer-create:hover) {
		background: var(
			--issue-composer-submit-hover,
			color-mix(in oklab, var(--issue-composer-submit-bg, var(--composer-accent)) 90%, transparent)
		);
	}
	@media (prefers-reduced-motion: reduce) {
		.composer-scope :global(.composer-window),
		.composer-form {
			transition: none;
			animation: none;
		}
	}
</style>
