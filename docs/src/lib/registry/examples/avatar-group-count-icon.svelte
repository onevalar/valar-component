<script lang="ts">
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Avatar from "$lib/registry/ui/avatar/index.js";

	const defaultCopy = { group: "Collaborators", more: "More collaborators" };
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Avatar.Group role="group" aria-label={copy.group} class="grayscale">
	<Avatar.Root>
		<Avatar.Image src="/favicon.svg" alt="Valar" />
		<Avatar.Fallback>CN</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root>
		<Avatar.Image src="https://github.com/maxleiter.png" alt="@maxleiter" />
		<Avatar.Fallback>LR</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root>
		<Avatar.Image src="https://github.com/evilrabbit.png" alt="@evilrabbit" />
		<Avatar.Fallback>ER</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.GroupCount role="img" aria-label={copy.more}>
		<PlusIcon aria-hidden="true" />
	</Avatar.GroupCount>
</Avatar.Group>
