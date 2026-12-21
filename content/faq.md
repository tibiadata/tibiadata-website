---
title: FAQ
layout: info
eyebrow: Help and answers
intro: Here are some frequently asked questions about TibiaData.
sidebar:
  title: Need more help?
  links:
    - title: API documentation
      icon: book
      description: Explore the API and its endpoints.
      text: Explore the docs
      url: https://docs.tibiadata.com/
    - title: Service status
      icon: activity
      description: Check the status of TibiaData services.
      text: View status
      url: https://status.tibiadata.com/
    - title: Get in touch
      icon: chat-dots
      description: Still have a question or want to report a problem?
      text: Contact us
      url: /contact/
---

## Are there any rate limits? {#rate-limit}

In production (`api.tibiadata.com`), there is no requests-per-second limit.
However, [restriction mode](https://tibiadata.com/2024/07/tibiadata-restriction-mode/)
is enabled, so highscores are limited.

In development (`dev.tibiadata.com`), the limit is 1 request per second and
100 requests per hour. These limits may change over time.

## Why do I get Cloudflare error 1020?

Error 1020 means a Cloudflare security rule blocked the request. If you think
the request was blocked by mistake, send the site owner the Ray ID and time
shown on the error page so they can investigate.

## How can I enable official Fansite API character data?

For a v5 deployment, configure `TIBIA_FANSITEAPI_TOKEN` in the container
environment. Without the token, character data continues to use HTML parsing.
The Fansite API is available only to fansites in Tibia's supported or promoted
fansite program.

## Can I self-host TibiaData?

Yes. Keep in mind that tibia.com has rate limits, so you cannot send too many
requests. If you have a Fansite API token, use it instead of parsing HTML.

## Is content cached differently on tibia.com?

Yes. HTML and Fansite API content have different cache timeouts, so the data
returned by each can differ.

## Are there differences between HTML parsing and Fansite API data?

Yes. `achievements[].grade` returns the achievement's points in the Fansite
API, but its star count in HTML.

## How long is data cached?

Caching was introduced in v2, as described in the
[cache intervals announcement](https://tibiadata.com/2018/11/tibiadata-cache-intervals/).
The intervals have since changed, and Cloudflare now handles caching. The
current configuration is:

### 900 seconds (15 minutes)

- GET `/v5/boostablebosses`
- GET `/v5/creature/:race`
- GET `/v5/creatures`
- GET `/v5/fansites`
- GET `/v5/highscores/:world/:category/:vocation/:page`
- GET `/v5/spell/:spell_id`
- GET `/v5/spells`

### 300 seconds (5 minutes)

- GET `/v5/character/:name`
- GET `/v5/house/:world/:house_id`
- GET `/v5/houses/:world/:town`
- GET `/v5/killstatistics/:world`
- GET `/v5/news/archive`
- GET `/v5/news/archive/:days`
- GET `/v5/news/id/:news_id`
- GET `/v5/news/latest`
- GET `/v5/news/newsticker`

### 120 seconds (2 minutes)

- GET `/v5/guild/:name`
- GET `/v5/guilds/:world`

### 60 seconds (1 minute)

- GET `/v5/world/:name`
- GET `/v5/worlds`
