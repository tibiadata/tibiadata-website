---
title: TibiaData API v3 released (v3.0.0)
date: 2022-03-01T11:45:00+00:00
categories:
  - Releases
  - TibiaData News
tags:
  - API
  - change
  - ChangeLog
  - characters
  - contribute
  - creatures
  - docs
  - fansite
  - GitHub
  - guilds
  - highscores
  - houses
  - JSON
  - killstatistics
  - Kong
  - news
  - open-source
  - RESTful API
  - server
  - spells
  - supported fansite
  - Tibia
  - TibiaData
  - v2
  - v3
  - worlds

---
A long waiting is over now.. today it&#8217;s finally time some new stuff!

**Today we can announce that version 3 of TibiaData API is released!**

Through our API, you can have access to an API providing information of <a rel="noreferrer noopener" href="https://docs.tibiadata.com/#get-/v3/character/-name-" target="_blank">characters</a>, <a rel="noreferrer noopener" href="https://docs.tibiadata.com/#get-/v3/guild/-name-" target="_blank">guilds</a>, <a rel="noreferrer noopener" href="https://docs.tibiadata.com/#get-/v3/highscores/-world-/-category-/-vocation-" target="_blank">highscores</a>, <a rel="noreferrer noopener" href="https://docs.tibiadata.com/#get-/v3/world/-name-" target="_blank">worlds</a> and a lot more of Tibia.  
You can based on the request provided by us build your own clients to retrieve the information you need.

### Changes of TibiaData API v3 {.wp-block-heading}

Since v3 is a rewrite of TibiaData from PHP to Golang, the difference between v2 and v3 is larger than between v1 and v2.  
Therefore we&#8217;ll not have a changelog list as we did in last release.

There have also been additions of endpoints like [creatures][1], <a rel="noreferrer noopener" href="https://docs.tibiadata.com/#get-/v3/fansites" target="_blank">fansites</a>, <a rel="noreferrer noopener" href="https://docs.tibiadata.com/#get-/v3/killstatistics/-world-" target="_blank">killstatistics</a> and more.

Head over to our documentation to play around with our API and get your tools migrated to v3.

### The documentation {.wp-block-heading}

The documentation from v3 has been swagger-generated, so you can easily generate your own TibiaData client to consume our API.

You can find the swagger.json file in our <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-api-docs" target="_blank">tibiadata-api-docs</a> repository on GitHub.

There is a swagger-documentation page available on <a rel="noreferrer noopener" href="https://docs.tibiadata.com" target="_blank">https://docs.tibiadata.com</a>, where you can play around.

### The code {.wp-block-heading}

As mentioned in previous blog posts, TibiaData is now publishing it&#8217;s code publicly on GitHub.

Dig around and contribute to our repo to enhance our service.

You can find all our repos under our GitHub organization <a rel="noreferrer noopener" href="https://github.com/TibiaData" target="_blank">here</a>.

We&#8217;ve also bumped the GitHub release version to match the API version.

### Upcoming improvements {.wp-block-heading}

We don&#8217;t have any proper error handling yet in addition to some other few minor things.

Therefore there will be some addition in the couple of days, but those will not impact you going from v2 to v3.

There will be separate blog posts when those are being added.

### Report issues {.wp-block-heading}

Report to us, if you find something that is not correct.  
Suggest to us, if you are missing some feature and we&#8217;ll implement it.

### Thank you! {.wp-block-heading}

Special thanks to [Kennedy][2] (aka kamilon) and <a rel="noreferrer noopener" href="https://github.com/Pedro-Pessoa" target="_blank">Pedro</a> for the huge amount of contributions to TibiaData and thanks for everyone testing and reporting issues.

Try it yourself!

Kind regards,  
Tobias

 [1]: https://docs.tibiadata.com/#get-/v3/creature/-race-
 [2]: https://github.com/kamilon