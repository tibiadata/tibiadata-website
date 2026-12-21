---
title: TibiaData release v3.6.0
date: 2023-01-25T14:16:00+00:00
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

### Added {#added.wp-block-heading}

  * Feature: adding support for k8s health endpoints (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/147" target="_blank" rel="noreferrer noopener">#147</a> by <a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)

### Changed {#changed.wp-block-heading}

  * Switching to assert.Empty from assert.Equal empty ([#181][1] by <a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Adjusting highscore span to support page up to 23 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/168" target="_blank" rel="noreferrer noopener">#168</a> by <a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Add more spell tests (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/179" target="_blank" rel="noreferrer noopener">#179</a> by <a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Bump github.com/stretchr/testify from 1.8.0 to 1.8.1 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/166" target="_blank" rel="noreferrer noopener">#166</a> by <a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)
  * Bump golang.org/x/text from 0.4.0 to 0.6.0 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/170" target="_blank" rel="noreferrer noopener">#170</a>, (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/173" target="_blank" rel="noreferrer noopener">#173</a> by <a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)
  * Bump golang from 1.19.2 to 1.19.5 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/169" target="_blank" rel="noreferrer noopener">#169</a>, <a href="https://github.com/TibiaData/tibiadata-api-go/pull/171" target="_blank" rel="noreferrer noopener">#171</a>, <a href="https://github.com/TibiaData/tibiadata-api-go/pull/174" target="_blank" rel="noreferrer noopener">#174</a> by <a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)
  * Bump github.com/gin-gonic/gin from 1.8.1 to 1.8.2 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/172" target="_blank" rel="noreferrer noopener">#172</a> by <a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)

### Fixed {#fixed.wp-block-heading}

  * Fix issue parsing summon mana cost (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/175" target="_blank" rel="noreferrer noopener">#175</a> by <a href="https://github.com/soul4soul" target="_blank" rel="noreferrer noopener">@soul4soul</a>)
  * Fix account badge parsing (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/178" target="_blank" rel="noreferrer noopener">#178</a> by <a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Fix guild date format (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/180" target="_blank" rel="noreferrer noopener">#180</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">@tobiasehlert</a>)

<hr class="wp-block-separator has-alpha-channel-opacity is-style-dots" />

You can find the changes in our Changelog  
<a href="https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#360---2023-01-25" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md</a>

You can find the v3.6.0 release on GitHub on:  
<a href="https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.6.0" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.6.0</a>

Kind regards,  
Tobias

 [1]: https://github.com/TibiaData/tibiadata-api-go/pull/181