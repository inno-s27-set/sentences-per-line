import type { Paragraph, Text } from "mdast";

import { MarkdownRuleDefinition } from "@eslint/markdown";
import {
	getIndexBeforeSecondSentence,
	getSentenceBoundaryIndices,
} from "sentences-per-line";

import { createLinkChecker } from "./createLinkChecker.ts";

/**
 * Structural view of the mdast nodes visited by this rule.
 * Only the fields needed to locate inline structures in the source text
 * are modeled.
 */
export interface OneOptions {
	additionalAbbreviations?: string[];
	locale?: string;
}

interface InlineNode {
	children?: InlineNode[];
	position?: {
		end: { offset?: number };
		start: { offset?: number };
	};
	type: string;
}

type InlineNodeWithPosition = InlineNode & {
	position: { end: { offset: number }; start: { offset: number } };
};

function collectBlankRanges(node: InlineNode, ranges: [number, number][]) {
	if (!hasPosition(node)) {
		for (const child of node.children ?? []) {
			collectBlankRanges(child, ranges);
		}

		return;
	}

	if (node.type === "text") {
		return;
	}

	const { end, start } = node.position;
	const children = Array.isArray(node.children) ? node.children : [];

	if (children.length === 0) {
		ranges.push([start.offset, end.offset]);
		return;
	}

	let firstChildStart: number | undefined;
	let lastChildEnd: number | undefined;

	for (const child of children) {
		if (hasPosition(child)) {
			const childStart = child.position.start.offset;
			const childEnd = child.position.end.offset;

			if (firstChildStart === undefined || childStart < firstChildStart) {
				firstChildStart = childStart;
			}

			if (lastChildEnd === undefined || childEnd > lastChildEnd) {
				lastChildEnd = childEnd;
			}
		}

		collectBlankRanges(child, ranges);
	}

	if (firstChildStart === undefined) {
		ranges.push([start.offset, end.offset]);
		return;
	}

	if (firstChildStart > start.offset) {
		ranges.push([start.offset, firstChildStart]);
	}

	if (lastChildEnd !== undefined && end.offset > lastChildEnd) {
		ranges.push([lastChildEnd, end.offset]);
	}
}

function hasPosition(node: InlineNode): node is InlineNodeWithPosition {
	const startOffset = node.position?.start.offset;
	const endOffset = node.position?.end.offset;

	return (
		typeof startOffset === "number" &&
		typeof endOffset === "number" &&
		Number.isInteger(startOffset) &&
		Number.isInteger(endOffset) &&
		endOffset >= startOffset
	);
}

const listMarkerPattern = /^(?:[-*+]|\d{1,9}[.)])[ \t]+/;

function getLineStart(text: string, offset: number) {
	return text.slice(0, offset).lastIndexOf("\n") + 1;
}

/**
 * @returns The prefix a new line needs to stay inside the same Markdown
 * containers as the physical line starting at `lineStart`. Blockquote
 * markers are kept verbatim. A list marker cannot be repeated (that would
 * start a new item), so it becomes spaces up to the content column:
 * "- Foo." continues as "  Bar.", "10. Foo." as "    Bar.", and
 * "> - Foo." as ">   Bar.". Indented continuation lines keep their indent
 * verbatim.
 */
function getLineContinuationPrefix(text: string, lineStart: number) {
	let containerEnd = lineStart;
	let cursor = lineStart;

	for (;;) {
		let probe = cursor;

		while (text[probe] === " " || text[probe] === "\t") {
			probe += 1;
		}

		if (text[probe] !== ">") {
			break;
		}

		probe += 1;

		if (text[probe] === " " || text[probe] === "\t") {
			probe += 1;
		}

		containerEnd = probe;
		cursor = probe;
	}

	let contentStart = containerEnd;

	while (text[contentStart] === " " || text[contentStart] === "\t") {
		contentStart += 1;
	}

	const marker = listMarkerPattern.exec(text.slice(contentStart));

	if (marker) {
		const contentIndent = contentStart + marker[0].length - containerEnd;

		return text.slice(lineStart, containerEnd) + " ".repeat(contentIndent);
	}

	return text.slice(lineStart, contentStart);
}

/**
 * @returns The prefix for a line created by splitting at `spaceStart`. This
 * mirrors the container prefix of the physical line containing the split,
 * falling back to the paragraph's first line for lazy continuation lines
 * that carry no prefix of their own, so created lines stay at the list
 * content indent or behind the blockquote marker instead of dropping to
 * column zero.
 */
function getSplitPrefix(text: string, node: Paragraph, spaceStart: number) {
	const prefix = getLineContinuationPrefix(
		text,
		getLineStart(text, spaceStart),
	);

	if (prefix !== "") {
		return prefix;
	}

	const nodeStart = node.position?.start.offset;

	if (typeof nodeStart === "number") {
		return getLineContinuationPrefix(text, getLineStart(text, nodeStart));
	}

	return "";
}

export const one: MarkdownRuleDefinition<{
	MessageIds: "multiple";
	RuleOptions: [OneOptions?];
}> = {
	create(context) {
		const additionalAbbreviations =
			context.options[0]?.additionalAbbreviations ?? [];
		const locale = context.options[0]?.locale;

		return {
			paragraph(node: Paragraph) {
				const insideLink = createLinkChecker(node);
				const reportedSpaceOffsets = new Set<number>();

				function report(spaceStart: number) {
					if (reportedSpaceOffsets.has(spaceStart) || insideLink(spaceStart)) {
						return;
					}

					reportedSpaceOffsets.add(spaceStart);
					const prefix = getSplitPrefix(
						context.sourceCode.text,
						node,
						spaceStart,
					);

					context.report({
						fix(fixer) {
							return fixer.replaceTextRange(
								[spaceStart, spaceStart + 1],
								`\n${prefix}`,
							);
						},
						loc: {
							end: context.sourceCode.getLocFromIndex(spaceStart + 1),
							start: context.sourceCode.getLocFromIndex(spaceStart),
						},
						messageId: "multiple",
					});
				}

				function checkTextNode(child: Text) {
					const index = getIndexBeforeSecondSentence(
						context.sourceCode.getText(child),
						additionalAbbreviations,
						locale,
					);
					if (!index) {
						return;
					}

					// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
					const spaceStart = child.position!.start.offset! + index;

					report(spaceStart);
				}

				for (const child of node.children) {
					if (child.type === "text") {
						checkTextNode(child);
					}
				}

				// A sentence boundary that falls between two inline nodes -
				// such as directly before a link or directly after emphasis -
				// is invisible to the per-text-node check above, so re-scan
				// the paragraph's raw source with inline structures masked.
				const nodeStart = node.position?.start.offset;

				if (
					nodeStart === undefined ||
					!Number.isInteger(nodeStart) ||
					node.children.length < 2
				) {
					return;
				}

				const blankRanges: [number, number][] = [];

				for (const child of node.children as unknown as InlineNode[]) {
					collectBlankRanges(child, blankRanges);
				}

				const boundaryIndices = getSentenceBoundaryIndices(
					context.sourceCode.getText(node),
					blankRanges.map(
						([rangeStart, rangeEnd]) =>
							[rangeStart - nodeStart, rangeEnd - nodeStart] as const,
					),
					additionalAbbreviations,
					locale,
				);

				for (const boundaryIndex of boundaryIndices) {
					report(nodeStart + boundaryIndex);
				}
			},
		};
	},
	meta: {
		docs: {
			description: "Limits Markdown sentences to one per line.",
		},
		fixable: "code",
		messages: {
			multiple: "Each sentence should be on its own line.",
		},
		schema: [
			{
				additionalProperties: false,
				properties: {
					additionalAbbreviations: {
						description:
							"Additional abbreviations to ignore when determining sentence boundaries.",
						items: { type: "string" },
						type: "array",
					},
					locale: {
						description:
							"BCP 47 locale tag to use when detecting sentence boundaries.",
						minLength: 1,
						type: "string",
					},
				},
				type: "object",
			},
		],
		type: "problem",
	},
};
