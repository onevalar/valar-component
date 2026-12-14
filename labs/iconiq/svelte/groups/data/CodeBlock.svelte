<script lang="ts">
	import {
		CodeBlock as ValarCodeBlock,
		CodeBlockActions,
		CodeBlockContent,
		CodeBlockCopyButton,
		CodeBlockFooter,
		CodeBlockHeader,
		CodeBlockLine,
		CodeBlockTitle,
	} from "@valar/svelte-ui/code-block";
	import { tokenizeCode } from "../../../groups/data/data";

	let {
		code,
		language,
		filename,
		showLineNumbers = true,
		highlightLines = [],
		onCopy,
	}: {
		code: string;
		language?: string;
		filename?: string;
		showLineNumbers?: boolean;
		highlightLines?: number[];
		onCopy?: (code: string) => void;
	} = $props();

	const lines = $derived(tokenizeCode(code));
	const highlighted = $derived(new Set(highlightLines));
</script>

<ValarCodeBlock size="sm" class="dg-code-block">
	{#if filename}
		<CodeBlockHeader>
			<CodeBlockTitle class="dg-code-tab" title={filename}>{filename}</CodeBlockTitle>
			<CodeBlockActions>
				<CodeBlockCopyButton
					value={code}
					copyLabel="Copy code"
					copiedLabel="Copied"
					onclick={() => onCopy?.(code)}
				/>
			</CodeBlockActions>
		</CodeBlockHeader>
	{:else}
		<CodeBlockActions class="dg-code-copy-float">
			<CodeBlockCopyButton
				value={code}
				copyLabel="Copy code"
				copiedLabel="Copied"
				onclick={() => onCopy?.(code)}
			/>
		</CodeBlockActions>
	{/if}

	{#if lines.length === 0}
		<div class="dg-muted dg-code-empty">Empty code block</div>
	{:else}
		<CodeBlockContent lineNumbers={showLineNumbers} class="dg-code-scroll">
			{#each lines as tokens, idx (idx)}
				{@const num = idx + 1}
				{@const isHi = highlighted.has(num)}
				<CodeBlockLine
					variant={isHi ? "highlighted" : "default"}
					data-highlighted={isHi ? "true" : "false"}
					code={tokens.map((t) => ({ content: t.value, class: `dg-tok-${t.kind}` }))}
				/>
			{/each}
		</CodeBlockContent>
	{/if}

	<CodeBlockFooter class="dg-code-footer">
		{#if language}
			<span class="dg-code-lang">{language}</span>
			<span aria-hidden="true">·</span>
		{/if}
		<span>{lines.length} {lines.length === 1 ? "line" : "lines"}</span>
	</CodeBlockFooter>
</ValarCodeBlock>
