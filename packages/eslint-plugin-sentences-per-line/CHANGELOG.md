# Changelog

## [0.1.7](https://github.com/inno-s27-set/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.6...eslint-plugin-sentences-per-line@v0.1.7) (2026-12-24)


### Features

* add getSentenceBoundaryIndices and detect boundaries at inline seams ([a4504bc](https://github.com/inno-s27-set/sentences-per-line/commit/a4504bc67d5114334b660fad829f3c185fd7d3e4))
* add no-split-sentence ESLint rule ([c5a0a97](https://github.com/inno-s27-set/sentences-per-line/commit/c5a0a970e5c22728546dc5c0793240f569dc54ad))
* add options for additional abbreviations ([#1278](https://github.com/inno-s27-set/sentences-per-line/issues/1278)) ([28f5a56](https://github.com/inno-s27-set/sentences-per-line/commit/28f5a567b92d951ad398102bf0f17db31fe069fa))
* use Intl.Segmenter to find sentence boundaries ([#1282](https://github.com/inno-s27-set/sentences-per-line/issues/1282)) ([327c318](https://github.com/inno-s27-set/sentences-per-line/commit/327c318c5aed3b528477f1c3ec83725ccef390e0))


### Bug Fixes

* detect sentences ending with ! and ? ([#1175](https://github.com/inno-s27-set/sentences-per-line/issues/1175)) ([6c78cf5](https://github.com/inno-s27-set/sentences-per-line/commit/6c78cf57c98cb4dbe950cee1dd59834dc73fe27d))
* don't split sentences inside Markdown table rows ([#1283](https://github.com/inno-s27-set/sentences-per-line/issues/1283)) ([5561ccf](https://github.com/inno-s27-set/sentences-per-line/commit/5561ccfb15487641ae902068d5f303a872bddcca))
* handle measurement endings and wrapped sentences in containers ([a21cb1f](https://github.com/inno-s27-set/sentences-per-line/commit/a21cb1f86039ad8e9ae3bd86ffc36646edfa325a))
* hoist trailing closing punctuation RegExp out of the loop ([#1345](https://github.com/inno-s27-set/sentences-per-line/issues/1345)) ([6518f05](https://github.com/inno-s27-set/sentences-per-line/commit/6518f05f19c3f9bccfe81cace2f524d6d50a121f))
* ignore sentence breaks inside Markdown links and after numbered title markers ([282b632](https://github.com/inno-s27-set/sentences-per-line/commit/282b632de1333152b7165ab5d8c7da69bfd0f327))
* preserve list and blockquote prefixes when splitting sentences ([c1d3f15](https://github.com/inno-s27-set/sentences-per-line/commit/c1d3f151532efe5930f213858c864600d68a16b6))
* remove the space between sentences when fixing ([#1280](https://github.com/inno-s27-set/sentences-per-line/issues/1280)) ([43b8b7d](https://github.com/inno-s27-set/sentences-per-line/commit/43b8b7d7f43edd2a645d793d48a4b5c70dfb7349))

## [0.1.6](https://github.com/JoshuaKGoldberg/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.5...eslint-plugin-sentences-per-line@v0.1.6) (2026-09-21)


### Features

* use Intl.Segmenter to find sentence boundaries ([#1282](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/1282)) ([327c318](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/327c318c5aed3b528477f1c3ec83725ccef390e0))


### Bug Fixes

* don't split sentences inside Markdown table rows ([#1283](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/1283)) ([5561ccf](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/5561ccfb15487641ae902068d5f303a872bddcca))
* hoist trailing closing punctuation RegExp out of the loop ([#1345](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/1345)) ([6518f05](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/6518f05f19c3f9bccfe81cace2f524d6d50a121f))

## [0.1.5](https://github.com/JoshuaKGoldberg/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.4...eslint-plugin-sentences-per-line@v0.1.5) (2026-09-20)


### Bug Fixes

* remove the space between sentences when fixing ([#1280](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/1280)) ([43b8b7d](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/43b8b7d7f43edd2a645d793d48a4b5c70dfb7349))

## [0.1.4](https://github.com/JoshuaKGoldberg/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.3...eslint-plugin-sentences-per-line@v0.1.4) (2026-09-20)


### Features

* add options for additional abbreviations ([#1278](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/1278)) ([28f5a56](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/28f5a567b92d951ad398102bf0f17db31fe069fa))

## [0.1.3](https://github.com/JoshuaKGoldberg/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.2...eslint-plugin-sentences-per-line@v0.1.3) (2026-06-27)


### Bug Fixes

* detect sentences ending with ! and ? ([#1175](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/1175)) ([6c78cf5](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/6c78cf57c98cb4dbe950cee1dd59834dc73fe27d))

## [0.1.2](https://github.com/JoshuaKGoldberg/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.1...eslint-plugin-sentences-per-line@v0.1.2) (2026-01-31)


### Bug Fixes

* bump new release for all packages ([#923](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/923)) ([71f35fa](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/71f35faa0522597fd3e0b5276eb2905b11588fa6))

## [0.1.1](https://github.com/JoshuaKGoldberg/sentences-per-line/compare/eslint-plugin-sentences-per-line@v0.1.0...eslint-plugin-sentences-per-line@v0.1.1) (2026-01-21)


### Features

* **prettier-plugin-sentences-per-line:** create initial Prettier plugin ([#794](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/794)) ([e5fbe5e](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/e5fbe5e5e285a2dc5c9aec66a40ca4d02213c19d))


### Bug Fixes

* **markdownlint-sentences-per-line:** add default and named property exports ([ad18be6](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/ad18be66c071b972987084de97f6ef985177e3de))
* remove test files from build output ([#882](https://github.com/JoshuaKGoldberg/sentences-per-line/issues/882)) ([8078f84](https://github.com/JoshuaKGoldberg/sentences-per-line/commit/8078f848edaf8261f80aafd45d1cad2bf26585e8))
