<script lang="ts">
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import Copy from "@lucide/svelte/icons/copy";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		actions = "Issue prompt actions",
		prepare = "Prepare issue prompt",
		choose = "Choose coding tool",
		editor = "Editor",
		terminal = "Terminal",
		prepared = "Issue prompt prepared for {tool}.",
	} = $props();
	let tool = $state("Editor");
	let status = $state("");
</script>

<div class="grid justify-items-center gap-3">
	<ButtonGroup.Root variant="pill" aria-label={actions}>
		<Button
			variant="ghost"
			size="icon-sm"
			aria-label={prepare}
			onclick={() => (status = prepared.replace("{tool}", tool === "Editor" ? editor : terminal))}
		>
			<Copy />
		</Button>
		<ButtonGroup.Separator />
		<DropdownMenu.Root>
			<DropdownMenu.Trigger>
				{#snippet child({ props })}
					<Button {...props} variant="ghost" size="icon-sm" aria-label={choose}>
						<ChevronDown />
					</Button>
				{/snippet}
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="min-w-32">
				<DropdownMenu.RadioGroup bind:value={tool}>
					<DropdownMenu.RadioItem value="Editor" closeOnSelect>{editor}</DropdownMenu.RadioItem>
					<DropdownMenu.RadioItem value="Terminal" closeOnSelect>{terminal}</DropdownMenu.RadioItem>
				</DropdownMenu.RadioGroup>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</ButtonGroup.Root>
	<p role="status" class="min-h-5 text-sm text-muted-foreground">{status}</p>
</div>
