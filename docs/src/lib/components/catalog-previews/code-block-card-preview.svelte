<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
</script>

<div
	class="flex w-full max-w-[320px] flex-col overflow-hidden rounded-[10px] border-[0.5px] border-border bg-card text-card-foreground"
>
	<div
		class="flex items-center justify-between border-b-[0.5px] border-border bg-muted/40 px-3 py-1.5 text-[11px] text-muted-foreground"
	>
		<span class="font-mono">tokens.css</span>
		<CopyIcon class="size-3" />
	</div>
	<pre class="px-3 py-2.5 font-mono text-[11px] leading-5 text-foreground"><span class="mr-3 text-muted-foreground select-none">1</span><span class="text-muted-foreground">:root</span> &#123;
<span class="mr-3 text-muted-foreground select-none">2</span>  --radius: <span class="text-muted-foreground">0.625rem</span>;
<span class="mr-3 text-muted-foreground select-none">3</span>  --border: <span class="text-muted-foreground">0.5px solid</span>;
<span class="mr-3 text-muted-foreground select-none">4</span>&#125;</pre>
</div>
