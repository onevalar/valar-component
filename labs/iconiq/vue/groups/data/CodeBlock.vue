<script setup lang="ts">
import {
	CodeBlock as ValarCodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFooter,
	CodeBlockHeader,
	CodeBlockLine,
	CodeBlockTitle,
} from "@valar/vue-ui/code-block";
import { computed } from "vue";
import { tokenizeCode } from "../../../groups/data/data";

const props = withDefaults(
	defineProps<{
		code: string;
		language?: string;
		filename?: string;
		showLineNumbers?: boolean;
		highlightLines?: number[];
	}>(),
	{ showLineNumbers: true, highlightLines: () => [] },
);

const emit = defineEmits<{ copy: [code: string] }>();

const lines = computed(() => tokenizeCode(props.code));
const highlighted = computed(() => new Set(props.highlightLines));
</script>

<template>
	<ValarCodeBlock size="sm" class="dg-code-block">
		<CodeBlockHeader v-if="filename">
			<CodeBlockTitle class="dg-code-tab" :title="filename">{{ filename }}</CodeBlockTitle>
			<CodeBlockActions>
				<CodeBlockCopyButton
					:value="code"
					copy-label="Copy code"
					copied-label="Copied"
					@click="emit('copy', code)"
				/>
			</CodeBlockActions>
		</CodeBlockHeader>
		<CodeBlockActions v-else class="dg-code-copy-float">
			<CodeBlockCopyButton
				:value="code"
				copy-label="Copy code"
				copied-label="Copied"
				@click="emit('copy', code)"
			/>
		</CodeBlockActions>

		<div v-if="lines.length === 0" class="dg-muted dg-code-empty">Empty code block</div>
		<CodeBlockContent v-else :line-numbers="showLineNumbers" class="dg-code-scroll">
			<CodeBlockLine
				v-for="(tokens, idx) in lines"
				:key="idx"
				:variant="highlighted.has(idx + 1) ? 'highlighted' : 'default'"
				:data-highlighted="highlighted.has(idx + 1) ? 'true' : 'false'"
				:code="tokens.map((t) => ({ content: t.value, class: `dg-tok-${t.kind}` }))"
			/>
		</CodeBlockContent>

		<CodeBlockFooter class="dg-code-footer">
			<template v-if="language">
				<span class="dg-code-lang">{{ language }}</span>
				<span aria-hidden="true">·</span>
			</template>
			<span>{{ lines.length }} {{ lines.length === 1 ? "line" : "lines" }}</span>
		</CodeBlockFooter>
	</ValarCodeBlock>
</template>
