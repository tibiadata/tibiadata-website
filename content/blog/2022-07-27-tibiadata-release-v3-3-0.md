---
title: TibiaData release v3.3.0
date: 2022-07-27T06:47:00+00:00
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

### Added {.wp-block-heading}

  * Add support to new boostable bosses page (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/152" target="_blank" rel="noreferrer noopener">#152</a>&nbsp;by&nbsp;<a href="https://github.com/tiagomartines11" target="_blank" rel="noreferrer noopener">tiagomartines11</a>)

### Changed {.wp-block-heading}

  * Removing **v** in container image tag (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/144" target="_blank">#144</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Updating `go build` step in dockerfile (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/148" target="_blank">#148</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Some go mod and workflow build updates (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/137" target="_blank">#137</a> by <a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Bump github.com/gin-gonic/gin from 1.7.7 to 1.8.1 (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/136" target="_blank">#136</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/140" target="_blank">#140</a> by <a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)
  * Bump golang from 1.18.1 to 1.18.4 (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/135" target="_blank">#135</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/138" target="_blank">#138</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/149" target="_blank">#149</a> by <a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)
  * Bump github.com/stretchr/testify from 1.7.1 to 1.8.0 (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/139" target="_blank">#139</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/141" target="_blank">#141</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/142" target="_blank">#142</a>, <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/143" target="_blank">#143</a> by <a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)
  * Bump github.com/gin-contrib/gzip from 0.0.5 to 0.0.6 (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/145" target="_blank">#145</a> by <a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)

### Fixed {.wp-block-heading}

  * Parsing issue when guild description contains founded string (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/151" target="_blank" rel="noreferrer noopener">#151</a>&nbsp;by&nbsp;<a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">tobiasehlert</a>)

<hr class="wp-block-separator has-alpha-channel-opacity is-style-dots" />

You can find the changes in our Changelog  
[https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md][1]

You can find the v3.3.0 release on GitHub on:  
<https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.3.0>

Kind regards,  
Tobias

 [1]: https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#330---2022-07-27