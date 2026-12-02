<script lang="ts">
	import QRCode from "qrcode";
	import { onMount } from "svelte";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const connectUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

	let dataUrl = $state("");

	onMount(() => {
		QRCode.toDataURL(connectUrl, { width: 160, margin: 4 }).then((url) => {
			dataUrl = url;
		});
	});
</script>

<Card.Root>
	<Card.Content class="flex justify-center pt-6">
		<div class="rounded-xl border p-4">
			{#if dataUrl}
				<img src={dataUrl} alt="" width="160" height="160" class="block" />
			{:else}
				<div class="size-[160px] animate-pulse rounded bg-muted"></div>
			{/if}
		</div>
	</Card.Content>
	<Card.Header class="text-center">
		<Card.Title>{previewCopy("Scan to connect your mobile device", "扫码连接移动设备")}</Card.Title>
		<Card.Description>
			{previewCopy(
				"Open the Ledger mobile app and scan this code to link your device.",
				"打开 Ledger 移动应用，扫描此二维码以关联设备。"
			)}
		</Card.Description>
	</Card.Header>
	<Card.Footer>
		<Button variant="secondary" class="w-full">{previewCopy("Got it", "知道了")}</Button>
	</Card.Footer>
</Card.Root>
