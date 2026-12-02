<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";

	let {
		yesterday = "Yesterday",
		read = "Read",
		iAlreadyCheckedTheLogs = "I already checked the logs.",
		sendTheReportToTheTeam = "Send the report to the team. Ping @valar if you need help.",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Message.Root>
		<Message.Content>
			<Message.Header>Olivia</Message.Header>
			<Bubble.Root variant="muted">
				<Bubble.Content>{iAlreadyCheckedTheLogs}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root align="end">
		<Message.Content>
			<Bubble.Root>
				<Bubble.Content>{sendTheReportToTheTeam}</Bubble.Content>
			</Bubble.Root>
			<Message.Footer>
				<div>
					{read} <span class="font-normal">{yesterday}</span>
				</div>
			</Message.Footer>
		</Message.Content>
	</Message.Root>
</div>
