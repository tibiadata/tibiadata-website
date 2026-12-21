---
title: TibiaData release v0.5.0
date: 2022-01-19T19:45:00+00:00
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

  * Add unit tests for Spells Overview API, fix bugs in Spells Overview API (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/55" target="_blank" rel="noreferrer noopener">#55</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for Spells API, fix various bugs in pulling of spell data (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/56" target="_blank" rel="noreferrer noopener">#56</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for Kill Statistics API, move to goquery (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/57" target="_blank" rel="noreferrer noopener">#57</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for Guild Overview and Guild API (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/58" target="_blank" rel="noreferrer noopener">#58</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for Creatures Overview and Creature API, fix bug (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/59" target="_blank" rel="noreferrer noopener">#59</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for Highscores API (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/61" target="_blank" rel="noreferrer noopener">#61</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for Fansites API (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/62" target="_blank" rel="noreferrer noopener">#62</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Add unit tests for News List API and News API (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/60" target="_blank" rel="noreferrer noopener">#60</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Create and use HighscoreCategory enum (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/63" target="_blank" rel="noreferrer noopener">#63</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Feature: Tibia Houses endpoints (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/26" target="_blank" rel="noreferrer noopener">#26</a>&nbsp;by&nbsp;<a href="https://github.com/tobiasehlert" target="_blank" rel="noreferrer noopener">tobiasehlert</a>)

### [][1]Changed {.wp-block-heading}

  * Refactor gin server to reduce code duplication (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/64" target="_blank" rel="noreferrer noopener">#64</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Cache new regex queries (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/66" target="_blank" rel="noreferrer noopener">#66</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)

### [][2]Fixed {.wp-block-heading}

  * Fix race condition with TibiadataRequestStruct (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/65" target="_blank" rel="noreferrer noopener">#65</a>&nbsp;by&nbsp;<a href="https://github.com/kamilon" target="_blank" rel="noreferrer noopener">kamilon</a>)
  * Bump docker/build-push-action from 2.7.0 to 2.8.0 (<a href="https://github.com/TibiaData/tibiadata-api-go/pull/68" target="_blank" rel="noreferrer noopener">#68</a>&nbsp;by&nbsp;[dep][3]<a href="https://github.com/dependabot" target="_blank" rel="noreferrer noopener">e</a>[ndabot][3])

<hr class="wp-block-separator has-text-color has-background has-cyan-bluish-gray-background-color has-cyan-bluish-gray-color is-style-dots" />

You can find the changes in our Changelog  
<a href="https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#050---2022-01-19" data-type="URL" target="_blank" rel="noreferrer noopener">https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md</a>

You can find the v0.5.0 release on GitHub on:  
<a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-go/releases/tag/v0.5.0" target="_blank">https://github.com/TibiaData/tibiadata-api-go/releases/tag/v0.5.0</a>

Kind regards,  
Tobias

 [1]: https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#changed
 [2]: https://github.com/TibiaData/tibiadata-api-go/blob/main/CHANGELOG.md#fixed
 [3]: https://github.com/dependabot