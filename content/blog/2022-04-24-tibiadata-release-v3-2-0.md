---
title: TibiaData release v3.2.0
date: 2022-04-24T19:04:33+00:00
categories:
  - Releases
tags:
  - API
  - bugfix
  - change
  - container
  - Docker
  - Docker Hub
  - fixed
  - GitHub
  - golang
  - latest
  - readme
  - RESTful API
  - Tibia
  - TibiaData
  - v3

---
We have released a new version of TibiaData!

### Changed {.wp-block-heading}

  * Adding support for finished auctions (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/115" target="_blank">#115</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/118" target="_blank">#118</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Enhancing deaths parsing of characters (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/116" target="_blank">#116</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Bump golang from 1.17.8 to 1.18.1 (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/108" target="_blank">#108</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/113" target="_blank">#113</a> by <a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)
  * Bump various workflow versions (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/101" target="_blank">#101</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/102" target="_blank">#102</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/109" target="_blank">#109</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/110" target="_blank">#110</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/111" target="_blank">#111</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/112" target="_blank">#112</a> by <a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)

### Fixed {.wp-block-heading}

  * Fix regex to handle one bed in house (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/105" target="_blank">#105</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Fix encoding of apostrophes in multiple places (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/106" target="_blank">#106</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Fix guild description to contain guild details ([#107][1] by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Fix characters missing marriage and some more tests (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/117" target="_blank">#117</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)

<hr class="wp-block-separator is-style-dots" />

You can find the changes in our Changelog  
<a href="https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#320---2022-04-24" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md</a>

You can find the v3.2.0 release on GitHub on:  
<a href="https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.2.0" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.2.0</a>

Kind regards,  
Tobias

 [1]: https://github.com/TibiaData/tibiadata-api-go/pull/107