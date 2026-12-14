<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	let { chinese = false }: { chinese?: boolean } = $props();
	let email = $state("");
	let pending = $state<{ address: string; editor: boolean }[]>([]);
	const duplicate = $derived(pending.some((item) => item.address === email.trim().toLowerCase()));
	function invite() {
		const address = email.trim().toLowerCase();
		if (!address || duplicate) return;
		pending = [...pending, { address, editor: false }];
		email = "";
	}
</script>

<section
	class="mx-auto grid w-full max-w-sm min-w-0 gap-3 rounded-xl border border-border bg-background p-4 text-sm text-foreground"
>
	<form
		class="grid min-w-0 gap-2"
		onsubmit={(event) => {
			event.preventDefault();
			invite();
		}}
	>
		<strong>{chinese ? "邀请同事" : "Invite teammates"}</strong><Input
			type="email"
			required
			placeholder="name@example.com"
			aria-label={chinese ? "邮箱" : "Email"}
			bind:value={email}
		/>{#if duplicate}<span role="alert">{chinese ? "已邀请该邮箱" : "Already invited"}</span
			>{/if}<Button type="submit" disabled={duplicate || !email.trim()}
			>{chinese ? "邀请" : "Invite"}</Button
		>
	</form>
	<output class="text-muted-foreground"
		>{chinese ? "等待接受" : "Pending"} · {pending.length}</output
	>{#each pending as item, i (item.address)}<div
			class="grid min-w-0 gap-2 border-t border-border pt-2"
		>
			<span class="break-all">{item.address}</span>
			<div class="flex flex-wrap gap-2">
				<Button
					size="sm"
					variant="outline"
					aria-pressed={item.editor}
					onclick={() => {
						item.editor = !item.editor;
					}}>{item.editor ? (chinese ? "编辑者" : "Editor") : chinese ? "查看者" : "Viewer"}</Button
				><Button
					size="sm"
					variant="ghost"
					onclick={() => {
						pending = pending.filter((x) => x !== item);
					}}>{chinese ? "撤销" : "Revoke"}</Button
				>
			</div>
		</div>{/each}
</section>
