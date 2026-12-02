<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
</script>

<Card.Root class="gap-2 py-4 shadow-none">
	<Card.Header class="px-4">
		<Card.Title class="text-sm"
			>{chinese ? "订阅我们的通讯" : "Subscribe to our newsletter"}</Card.Title
		>
		<Card.Description
			>{chinese
				? "订阅以接收有关侧边栏的更新和资讯。"
				: "Opt-in to receive updates and news about the sidebar."}</Card.Description
		>
	</Card.Header>
	<Card.Content class="px-4">
		<form>
			<div class="grid gap-2.5">
				<Sidebar.Input type="email" placeholder={chinese ? "邮箱" : "Email"} />
				<Button
					class="w-full bg-sidebar-primary text-sidebar-primary-foreground shadow-none"
					size="sm"
				>
					{chinese ? "订阅" : "Subscribe"}
				</Button>
			</div>
		</form>
	</Card.Content>
</Card.Root>
