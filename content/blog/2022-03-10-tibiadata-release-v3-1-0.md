---
title: TibiaData release v3.1.0
date: 2022-03-10T09:08:00+00:00
categories:
  - Releases
tags:
  - API
  - bugfix
  - change
  - container
  - Docker
  - Docker Hub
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

  * Renaming Tibiadata to TibiaData (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/90" target="_blank" rel="noreferrer noopener">#90</a>&nbsp;by&nbsp;<a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Removing injection of houseType from assets (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/95" target="_blank" rel="noreferrer noopener">#95</a>&nbsp;by&nbsp;<a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Removing return of loyalty title on no title (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/98" target="_blank" rel="noreferrer noopener">#98</a>&nbsp;by&nbsp;<a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">@tobiasehlert</a>)
  * Bump docker/login-action from 1.14.0 to 1.14.1 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/87" target="_blank" rel="noreferrer noopener">#87</a>&nbsp;by&nbsp;<a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)
  * Bump actions/checkout from 2 to 3 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/88" target="_blank" rel="noreferrer noopener">#88</a>&nbsp;by&nbsp;<a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)
  * Bump golang from 1.17.7 to 1.17.8 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/96" target="_blank" rel="noreferrer noopener">#96</a>&nbsp;by&nbsp;<a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">@dependabot</a>)

### Fixed {.wp-block-heading}

  * Environment function logic fix (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/91" target="_blank">#91</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">@tobiasehlert</a>)
  * Stop using ioutil as it is deprecated (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/92" target="_blank">#92</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/Pedro-Pessoa" target="_blank">@Pedro-Pessoa</a>)
  * Adding sanitize of nbsp string in death section of players (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/99" target="_blank">#99</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">@tobiasehlert</a>)

<hr class="wp-block-separator is-style-dots" />

You can find the changes in our Changelog  
<a href="https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#310---2022-03-10" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md</a>

You can find the v3.1.0 release on GitHub on:  
<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.1.0" target="_blank">https://github.com/TibiaData/tibiadata-api-go/releases/tag/v3.1.0</a>

Kind regards,  
Tobias