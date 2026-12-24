import type { Paragraph, PhrasingContent } from "mdast";

export function createLinkChecker(paragraph: Paragraph) {
	const ranges: [number, number][] = [];

	function visit(node: Paragraph | PhrasingContent) {
		if (node.type === "link" || node.type === "linkReference") {
			const start = node.position?.start.offset;
			const end = node.position?.end.offset;
			if (start !== undefined && end !== undefined) {
				ranges.push([start, end]);
			}
		} else if ("children" in node) {
			node.children.forEach(visit);
		}
	}

	visit(paragraph);
	return (offset: number) =>
		ranges.some(([start, end]) => start <= offset && offset < end);
}
