<script lang="ts">
	import ArrowLeft from "@lucide/svelte/icons/arrow-left";
	import ArrowRight from "@lucide/svelte/icons/arrow-right";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button variant="outline" size="sm">1</Button>
		<Button variant="outline" size="sm">2</Button>
		<Button variant="outline" size="sm">3</Button>
		<Button variant="outline" size="sm">4</Button>
		<Button variant="outline" size="sm">5</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button variant="outline" size="icon-sm" aria-label={chinese ? "上一步" : "Previous"}>
			<ArrowLeft />
		</Button>
		<Button variant="outline" size="icon-sm" aria-label={chinese ? "下一步" : "Next"}>
			<ArrowRight />
		</Button>
	</ButtonGroup.Root>
</ButtonGroup.Root>
