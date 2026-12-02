<script lang="ts">
	import { Separator } from "$lib/registry/ui/separator/index.js";

	let {
		settings = "Settings",
		managePreferences = "Manage preferences",
		account = "Account",
		profileSecurity = "Profile & security",
		help = "Help",
		supportDocs = "Support & docs",
	} = $props();
</script>

<div class="flex items-center gap-2 text-sm md:gap-4">
	<div class="flex flex-col gap-1">
		<span class="font-medium">{settings}</span>
		<span class="text-xs text-muted-foreground">{managePreferences}</span>
	</div>
	<Separator orientation="vertical" decorative />
	<div class="flex flex-col gap-1">
		<span class="font-medium">{account}</span>
		<span class="text-xs text-muted-foreground">{profileSecurity}</span>
	</div>
	<Separator orientation="vertical" decorative class="hidden md:block" />
	<div class="hidden flex-col gap-1 md:flex">
		<span class="font-medium">{help}</span>
		<span class="text-xs text-muted-foreground">{supportDocs}</span>
	</div>
</div>
