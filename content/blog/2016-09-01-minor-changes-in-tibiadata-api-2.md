---
title: Minor changes in TibiaData API
date: 2016-09-01T19:50:09+00:00
categories:
  - Changes
  - TibiaData News
tags:
  - API
  - bugfix
  - change
  - ChangeLog
  - characters
  - guilds
  - JSON
  - RESTful API
  - Stefan Ehlert
  - Tibia
  - TibiaData
  - v1

---
There have been some minor changes to the TibiaData API on all requests.

### Bug-fixes {#bug-fixes.wp-block-heading}

  * Overall fix 
      * JSON formatation set to run unicode on every API call
      * API request sometimes return no answer.. but we try to retrieve data multiple times before failing 
  * <a href="https://tibiadata.com/docs/v1/characters/" data-type="page" data-id="9">Characters</a> view 
      * last_login value return was giving wrong formatted return 
  * <a href="https://tibiadata.com/docs/v1/guilds/" data-type="page" data-id="12">Guilds</a> view 
      * description was not fully working.. now the guildname is not removed within the description field 

Credits once again to Stefan Ehlert who reported some of the&nbsp;issues in the API.  
Keep the reports coming and feel free to suggest new features too!

Regards,  
Tobias