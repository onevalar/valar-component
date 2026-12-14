import {
	CodeBlock as ValarCodeBlock,
	CodeBlockActions,
	CodeBlockContent,
	CodeBlockCopyButton,
	CodeBlockFooter,
	CodeBlockHeader,
	CodeBlockLine,
	CodeBlockTitle,
} from "@valar/react-ui/code-block";
import { useMemo } from "react";
import { tokenizeCode } from "../../../groups/data/data";

export type IconiqCodeBlockProps = {
	code: string;
	language?: string;
	filename?: string;
	showLineNumbers?: boolean;
	highlightLines?: number[];
	onCopy?: (code: string) => void;
};

export function IconiqCodeBlock({
	code,
	language,
	filename,
	showLineNumbers = true,
	highlightLines = [],
	onCopy,
}: IconiqCodeBlockProps) {
	const lines = useMemo(() => tokenizeCode(code), [code]);
	const highlighted = useMemo(() => new Set(highlightLines), [highlightLines]);

	return (
		<ValarCodeBlock size="sm" className="dg-code-block">
			{filename && (
				<CodeBlockHeader>
					<CodeBlockTitle className="dg-code-tab" title={filename}>
						{filename}
					</CodeBlockTitle>
					<CodeBlockActions>
						<CodeBlockCopyButton
							value={code}
							copyLabel="Copy code"
							copiedLabel="Copied"
							onClick={() => onCopy?.(code)}
						/>
					</CodeBlockActions>
				</CodeBlockHeader>
			)}

			{!filename && (
				<CodeBlockActions className="dg-code-copy-float">
					<CodeBlockCopyButton
						value={code}
						copyLabel="Copy code"
						copiedLabel="Copied"
						onClick={() => onCopy?.(code)}
					/>
				</CodeBlockActions>
			)}

			{lines.length === 0 ? (
				<div className="dg-muted dg-code-empty">Empty code block</div>
			) : (
				<CodeBlockContent lineNumbers={showLineNumbers} className="dg-code-scroll">
					{lines.map((tokens, idx) => {
						const num = idx + 1;
						const isHi = highlighted.has(num);
						return (
							<CodeBlockLine
								key={num}
								variant={isHi ? "highlighted" : "default"}
								data-highlighted={isHi ? "true" : "false"}
								code={tokens.map((t) => ({
									content: t.value,
									className: `dg-tok-${t.kind}`,
								}))}
							/>
						);
					})}
				</CodeBlockContent>
			)}

			<CodeBlockFooter className="dg-code-footer">
				{language && <span className="dg-code-lang">{language}</span>}
				{language && <span aria-hidden="true">·</span>}
				<span>
					{lines.length} {lines.length === 1 ? "line" : "lines"}
				</span>
			</CodeBlockFooter>
		</ValarCodeBlock>
	);
}
