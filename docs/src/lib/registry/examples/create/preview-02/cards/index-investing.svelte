<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Dollar-Cost Averaging", "定期定额投资")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"A strategy for building wealth over time.",
				"通过长期投资积累财富。"
			)}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<Card.Description class="mt-3 text-sm leading-relaxed">
			<a href="#/" class="underline underline-offset-4 hover:text-primary"
				>{previewCopy("Over time", "从长期看")}</a
			>{previewCopy(
				", this smooths out the average cost of your investments. When prices drop, your fixed amount buys more shares. When prices rise, you buy fewer. The result is a lower average cost per share compared to lump-sum investing during volatile periods.",
				"，定投可以平摊投资成本。价格下跌时，同一笔资金可以买到更多份额；价格上涨时则买得更少。在市场波动期间，相比一次性投资，这有助于降低每份的平均成本。"
			)}
		</Card.Description>
	</Card.Content>
</Card.Root>
