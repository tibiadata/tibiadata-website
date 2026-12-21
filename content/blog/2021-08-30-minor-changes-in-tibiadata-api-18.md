---
title: Minor changes in TibiaData API
date: 2021-08-30T11:39:31+00:00
categories:
  - Changes
  - TibiaData News
tags:
  - API
  - bugfix
  - change
  - ChangeLog
  - characters
  - fansite
  - houses
  - RESTful API
  - supported fansite
  - Tibia
  - TibiaData
  - v2

---
There have been a minor change to the TibiaData API regarding the characters views. 

### Bug-fixes<a rel="noreferrer noopener" style="font-size: revert;" href="https://tibiadata.com/doc-api-v2/characters/" target="_blank"></a> {#bug-fixes.wp-block-heading}

  * <a href="https://tibiadata.com/docs/v2/characters/" data-type="page" data-id="233" target="_blank" rel="noreferrer noopener">Characters</a> view
      * HTML changes on tibia.com broke parser (which caused <a rel="noreferrer noopener" href="https://tibiadata.com/2021/08/ongoing-disturbances-in-our-api-7/" target="_blank">disturbances</a>)
      * first row of tables was ignored but is back again now
      * implementing support for multiple houses (replaced house with houses)
  * <a href="https://tibiadata.com/docs/v2/houses/" data-type="page" data-id="250" target="_blank" rel="noreferrer noopener">Houses</a> view
      * fixing list of all houses

Credits to all who sent the report of the bug in the API.  
Keep the reports coming and feel free to suggest new features too!

Regards,  
Tobias