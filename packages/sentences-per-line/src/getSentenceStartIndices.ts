export const defaultLocale = "en-US";

const segmenterCache = new Map<string, Intl.Segmenter>();

export function getSentenceStartIndices(line: string, locale: string) {
	let segmenter = segmenterCache.get(locale);

	if (!segmenter) {
		segmenter = createSegmenter(locale);
		segmenterCache.set(locale, segmenter);
	}

	const indices = new Set<number>();

	// A middle dot can introduce a numbered title, e.g. "Lab · 1. Run".
	let followsTitleNumber = false;
	for (const { index, segment } of segmenter.segment(line)) {
		if (!followsTitleNumber) {
			indices.add(index);
		}

		followsTitleNumber = /·[ \t]+\d+\.[ \t]+$/.test(segment);
	}

	return indices;
}

function createSegmenter(locale: string) {
	try {
		return new Intl.Segmenter([locale, defaultLocale], {
			granularity: "sentence",
		});
	} catch (error) {
		throw new RangeError(
			`Invalid locale "${locale}": expected a BCP 47 language tag such as "${defaultLocale}".`,
			{ cause: error },
		);
	}
}
