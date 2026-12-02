<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";

	const defaultCopy = {
		direction: "Direction",
		rtl: "RTL — العربية",
		ltrEnglish: "LTR — English",
		directionTabs: "Direction tabs",
		account: "الحساب / Account",
		security: "الأمان / Security",
		inheritedDirection: "اتجاه موروث — inherited direction",
		mirroredArrowKeys: "مفاتيح معكوسة — mirrored arrow keys",
		value: "القيمة / Value:",
		directionValue: "Direction value",
		popover: "Popover",
		directionPopover: "Direction popover",
		logicalStart: "محاذاة البداية / logical start",
		portalKeepsContextNotDomInheritance: "Portal keeps context, not DOM inheritance.",
		menu: "Menu",
		more: "المزيد / More",
		settings: "الإعدادات / Settings",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let direction = $state<"ltr" | "rtl">("rtl");
	let value = $state(35);
</script>

<div class="grid w-full max-w-lg gap-5" data-direction-demo>
	<label class="flex items-center gap-3 text-sm">
		{copy.direction}
		<select
			aria-label={copy.direction}
			bind:value={direction}
			class="rounded-md border bg-background p-2"
		>
			<option value="rtl">{copy.rtl}</option>
			<option value="ltr">{copy.ltrEnglish}</option>
		</select>
	</label>
	<div dir={direction} class="grid gap-5 rounded-lg border p-5">
		<Tabs.Root value="account">
			<Tabs.List aria-label={copy.directionTabs}>
				<Tabs.Trigger value="account">{copy.account}</Tabs.Trigger>
				<Tabs.Trigger value="security">{copy.security}</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="account" class="text-sm">{copy.inheritedDirection}</Tabs.Content>
			<Tabs.Content value="security" class="text-sm">{copy.mirroredArrowKeys}</Tabs.Content>
		</Tabs.Root>
		<div class="grid gap-3">
			<p class="text-sm">{copy.value} <output>{value}</output></p>
			<Slider type="single" dir={direction} bind:value aria-label={copy.directionValue} max={100} />
		</div>
		<div class="flex flex-wrap gap-3">
			<Popover.Root>
				<Popover.Trigger>
					{#snippet child({ props })}<Button {...props} variant="outline">{copy.popover}</Button
						>{/snippet}
				</Popover.Trigger>
				<Popover.Content
					dir={direction}
					align="start"
					class="w-64"
					aria-label={copy.directionPopover}
				>
					<p class="text-sm">{copy.logicalStart}</p>
					<p dir="ltr" class="mt-2 text-sm text-muted-foreground">
						{copy.portalKeepsContextNotDomInheritance}
					</p>
				</Popover.Content>
			</Popover.Root>
			<DropdownMenu.Root dir={direction}>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}<Button {...props} variant="outline">{copy.menu}</Button
						>{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="start">
					<DropdownMenu.Item>{copy.account}</DropdownMenu.Item>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>{copy.more}</DropdownMenu.SubTrigger>
						<DropdownMenu.SubContent side={direction === "rtl" ? "left" : "right"}>
							<DropdownMenu.Item>{copy.settings}</DropdownMenu.Item>
						</DropdownMenu.SubContent>
					</DropdownMenu.Sub>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>
		<pre dir="ltr" class="overflow-x-auto rounded-md bg-muted p-3 text-start text-xs"><code
				>const direction = "ltr";</code
			></pre>
	</div>
</div>
