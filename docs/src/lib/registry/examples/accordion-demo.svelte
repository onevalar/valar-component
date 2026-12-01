<script lang="ts">
	import * as Accordion from "$lib/registry/ui/accordion/index.js";

	let {
		items = [
			{
				value: "shipping",
				trigger: "What are your shipping options?",
				content:
					"We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.",
			},
			{
				value: "returns",
				trigger: "What is your return policy?",
				content:
					"Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.",
			},
			{
				value: "support",
				trigger: "How can I contact customer support?",
				content:
					"Reach us via email, live chat, or phone. We respond within 24 hours during business days.",
			},
		],
	} = $props();
</script>

<Accordion.Root type="single" value="shipping" class="max-w-lg">
	{#each items as item (item.value)}
		<Accordion.Item value={item.value}>
			<Accordion.Trigger>{item.trigger}</Accordion.Trigger>
			<Accordion.Content>{item.content}</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
