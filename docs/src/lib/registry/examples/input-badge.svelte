<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let { beta = "Beta", webhookURL = "Webhook URL" } = $props();
</script>

<Field.Field>
	<Field.Label for="input-badge">
		{webhookURL}
		<Badge variant="secondary" class="ml-auto">{beta}</Badge>
	</Field.Label>
	<Input id="input-badge" type="url" placeholder="https://api.example.com/webhook" />
</Field.Field>
