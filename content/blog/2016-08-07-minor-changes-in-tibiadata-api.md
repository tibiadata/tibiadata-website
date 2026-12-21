---
title: Minor changes in TibiaData API
date: 2016-08-07T05:42:15+00:00
categories:
  - Changes
  - TibiaData News
tags:
  - Achievements
  - API
  - bugfix
  - change
  - ChangeLog
  - characters
  - feature
  - guilds
  - JSON
  - Stefan Ehlert
  - Tibia
  - TibiaData
  - v1

---
There have been some minor changes to the TibiaData API regarding the character and guild view.

### New features {#new-features.wp-block-heading}

  * <a href="https://tibiadata.com/docs/v1/characters/" data-type="page" data-id="9">Characters</a> view 
      * returns now account achievements which are displayed on official tibia homepage
      * showing other account characters include online/offline status now 

### Bug-fixes {#bug-fixes.wp-block-heading}

  * <a href="https://tibiadata.com/docs/v1/characters/" data-type="page" data-id="9">Characters</a> view 
      * regarding account information does return faulty formatted JSON in some situations 
  * <a href="https://tibiadata.com/docs/v1/guilds/" data-type="page" data-id="12">Guilds</a> view 
      * regarding members is reformatted that rank titles are not keys anymore 

Credits to Stefan Ehlert who reported the issues in the API.  
Keep the reports coming and feel free to suggest new features too!

Regards,  
Tobias