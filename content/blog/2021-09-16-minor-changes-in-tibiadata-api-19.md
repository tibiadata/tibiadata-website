---
title: Minor changes in TibiaData API
date: 2021-09-16T12:38:10+00:00
categories:
  - Changes
  - TibiaData News
tags:
  - API
  - cache
  - change
  - JSON
  - Kong
  - RESTful API
  - server
  - Tibia
  - TibiaData
  - v2

---
There have been a minor change to the TibiaData API regarding the gateway handling the requests.

Earlier, we&#8217;ve been using Nginx as handler of the requests, but we have successfully switched to Kong API Gateway instead. This is a first step into upcoming changes..

There are two things we would like to highlight so far.

  1. New headers related to caching by Kong  
    API requests are cached in Kong API gateway instead of inside the application and with that there come a few benefits.  
    Two new headers that are in place which could be nice for you to know more about:
      * Age &#8211; shows the age of the page in seconds (not presented if its not cached)
      * X-Cache-Status &#8211; identifies the status of the request’s proxy cache
          * Miss &#8211; the request was satisfied by being proxied upstream and parsed fresh data from tibia.com
          * Hit &#8211; the request was satisfied and served from cache
          * Bypass &#8211; the request could not be satisfied by the cache
  2. Response about page not found/no route existing
      * Earlier behavior, you where presented with a page not found page.
      * New behavior, you will either get a page not found or a JSON response saying there is no route.
      * Future change, you will later on only use JSON responses all the way.

If you want to know more, what the cache intervals are for the different endpoints, you can read our post about <a rel="noreferrer noopener" href="https://tibiadata.com/2018/11/tibiadata-cache-intervals/" data-type="post" data-id="461" target="_blank">TibiaData cache intervals</a>.

Please get in touch with us if you are experiencing any issues and we can try to resolve those.

Regards,  
Tobias