---
title: TibiaData release v0.4.0
date: 2022-01-12T18:14:57+00:00
categories:
  - Releases
tags:
  - API
  - beta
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

### Added {.wp-block-heading}

  * Enhance data collection and debugging information (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/31" target="_blank">#31</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Adding rate-limit detection and status code switching (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/36" target="_blank">#36</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Adding TIBIADATA_HOST env (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/39" target="_blank">#39</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Rewrite of characters and adding of unit testing (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/40" target="_blank">#40</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/kamilon" target="_blank">kamilon</a>)
  * Adding codecov.io (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/48" target="_blank">#48</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Adding new Tibia News endpoints (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/32" target="_blank">#32</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Worlds Overview unit tests (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/53" target="_blank">#53</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/kamilon" target="_blank">kamilon</a>)
  * World unit tests (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/54" target="_blank" rel="noreferrer noopener">#54</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)

### Changed {.wp-block-heading}

  * Refactor to use pure goquery and no manual regex on guilds (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/29" target="_blank">#29</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/JorgeMag96" target="_blank">JorgeMag96</a>)
  * Performing go mod tidy (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/43" target="_blank">#43</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Use new assert instead of passing t many times (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/45" target="_blank">#45</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/Pedro-Pessoa" target="_blank">Pedro-Pessoa</a>)
  * Updating workflows (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/51" target="_blank">#51</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Bump golang from 1.17.5 to 1.17.6 (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/50" target="_blank">#50</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/dependabot" target="_blank">dependabot</a>)
  * Reduce dependencies (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/44" target="_blank">#44</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/Pedro-Pessoa" target="_blank">Pedro-Pessoa</a>)
  * Clean up webserver.go and a few utility funcs (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/37" target="_blank" rel="noreferrer noopener">#37</a>,&nbsp;<a href="https://github.com/TibiaData/tibiadata-api-go/pull/52" target="_blank" rel="noreferrer noopener">#52</a>&nbsp;by&nbsp;<a href="https://github.com/Pedro-Pessoa" target="_blank" rel="noreferrer noopener">Pedro-Pessoa</a>)

### Fixed {.wp-block-heading}

  * Maintenance mode detection with error message return (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/34" target="_blank">#34</a>&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Guilds name upper casing correction ([#][1]<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/35" target="_blank">35&nbsp;</a>by&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)
  * Handle timezone information during DateTime parsing (<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/46" target="_blank">#46</a>,&nbsp;<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/pull/49" target="_blank">#</a>[49][2]&nbsp;by&nbsp;<a rel="noreferrer noopener" href="https://github.com/kamilon" target="_blank">kamilon</a>,&nbsp;<a rel="noreferrer noopener" href="https://github.com/tobiasehlert" target="_blank">tobiasehlert</a>)

<hr class="wp-block-separator has-text-color has-background has-cyan-bluish-gray-background-color has-cyan-bluish-gray-color is-style-dots" />

You can find the changes in our Changelog  
<a href="https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#040---2022-01-12" data-type="URL" data-id="https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#040---2022-01-12" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md</a>

You can find the v0.4.0 release on GitHub on:  
<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/releases/tag/v0.4.0" target="_blank">https://github.com/TibiaData/tibiadata-api-go/releases/tag/v0.4.0</a>

Kind regards,  
Tobias

 [1]: https://github.com/TibiaData/tibiadata-api-go/pull/35
 [2]: https://github.com/TibiaData/tibiadata-api-go/pull/49