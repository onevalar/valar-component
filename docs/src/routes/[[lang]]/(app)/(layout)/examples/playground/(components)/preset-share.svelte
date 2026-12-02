<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { copy } from "../../copy.js";
</script>

<Popover.Root>
	<Popover.Trigger class={buttonVariants({ variant: "secondary" })}
		>{copy("Share", "分享")}</Popover.Trigger
	>
	<Popover.Content class="w-[520px]" align="end">
		<div class="flex flex-col space-y-2 text-center sm:text-start">
			<h3 class="text-lg font-semibold">{copy("Share preset", "分享预设")}</h3>
			<p class="text-sm text-muted-foreground">
				{copy(
					"Anyone who has this link and an OpenAI account will be able to view this.",
					"拥有此链接和 OpenAI 账户的人都可以查看此预设。"
				)}
			</p>
		</div>
		<div class="flex items-center space-x-2 pt-4">
			<div class="grid flex-1 gap-2">
				<Label for="link" class="sr-only">{copy("Link", "链接")}</Label>
				<Input
					id="link"
					value="https://platform.openai.com/playground/p/7bbKYQvsVkNmVb8NGcdUOLae?model=text-davinci-003"
					readonly
					class="h-9"
				/>
			</div>
			<Button type="submit" size="sm" class="px-3">
				<span class="sr-only"> {copy("Copy", "复制")} </span>
				<CopyIcon />
			</Button>
		</div>
	</Popover.Content>
</Popover.Root>
