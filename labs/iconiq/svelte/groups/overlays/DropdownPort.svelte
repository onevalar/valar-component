<script lang="ts">
	import { buttonVariants } from "@valar/svelte-ui/button";
	import * as DropdownMenu from "@valar/svelte-ui/dropdown-menu";
	import * as Select from "@valar/svelte-ui/select";
	import type { DropdownOptionData } from "../../../groups/overlays/data";

	let {
		variant,
		options,
		value = undefined,
		placeholder = "选择状态",
		disabled = false,
		onOpenChange,
		onValueChange,
		onAction,
	}: {
		variant: "select" | "action";
		options: DropdownOptionData[];
		value?: string;
		placeholder?: string;
		disabled?: boolean;
		onOpenChange?: (open: boolean) => void;
		onValueChange?: (value: string) => void;
		onAction?: (value: string) => void;
	} = $props();

	const groups = $derived(Array.from(new Set(options.map((o) => o.group))));
	const selectItems = $derived(
		options.map((o) => ({ value: o.value, label: o.label, disabled: o.disabled })),
	);
</script>

<div class="iq-ov-dropdown-wrap">
	{#if variant === "select"}
		<Select.Root
			type="single"
			{value}
			{disabled}
			{placeholder}
			items={selectItems}
			onOpenChange={(next) => onOpenChange?.(next)}
			onValueChange={(next) => {
				if (next) onValueChange?.(next);
			}}
		>
			<Select.Trigger class="iq-ov-dropdown-trigger">
				<Select.Value {placeholder} />
			</Select.Trigger>
			<Select.Content side="bottom" align="start" sideOffset={4}>
				{#each groups as g, gi (g)}
					{#if gi > 0}
						<Select.Separator />
					{/if}
					<Select.Group>
						<Select.Label>{g}</Select.Label>
						{#each options.filter((o) => o.group === g) as opt (opt.value)}
							<Select.Item value={opt.value} label={opt.label} disabled={opt.disabled}>
								{opt.label}
							</Select.Item>
						{/each}
					</Select.Group>
				{/each}
			</Select.Content>
		</Select.Root>
	{:else}
		<DropdownMenu.Root onOpenChange={(next) => onOpenChange?.(next)}>
			<DropdownMenu.Trigger
				class={`${buttonVariants({ variant: "outline" })} iq-ov-dropdown-trigger`}
				{disabled}
			>
				<span>{placeholder}</span>
				<span class="iq-ov-dropdown-chevron" aria-hidden="true">▾</span>
			</DropdownMenu.Trigger>
			<DropdownMenu.Content
				side="bottom"
				align="start"
				sideOffset={4}
			>
				{#each groups as g, gi (g)}
					{#if gi > 0}
						<DropdownMenu.Separator />
					{/if}
					<DropdownMenu.Group>
						<DropdownMenu.Label>{g}</DropdownMenu.Label>
						{#each options.filter((o) => o.group === g) as opt (opt.value)}
							<DropdownMenu.Item
								disabled={opt.disabled}
								variant={opt.destructive ? "destructive" : "default"}
								onSelect={() => onAction?.(opt.value)}
							>
								{opt.label}
							</DropdownMenu.Item>
						{/each}
					</DropdownMenu.Group>
				{/each}
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	{/if}
</div>
