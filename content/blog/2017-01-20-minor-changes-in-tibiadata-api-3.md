---
title: Minor changes in TibiaData API
date: 2017-01-20T21:44:28+00:00
categories:
  - Changes
  - TibiaData News
tags:
  - API
  - bugfix
  - change
  - ChangeLog
  - characters
  - feature
  - highscores
  - JSON
  - news
  - online
  - RESTful API
  - Stefan Ehlert
  - Tibia
  - TibiaData
  - v1
  - worlds

---
There have been some minor changes to the TibiaData API regarding the worlds and news&nbsp;view.

### New features {#new-features.wp-block-heading}

  * <a href="https://tibiadata.com/docs/v1/worlds/" data-type="page" data-id="18">Worlds</a> view 
      * total online number is implemented 

### Bug-fixes {#bug-fixes.wp-block-heading}

  * [Char][1]<a href="https://tibiadata.com/docs/v1/characters/" data-type="page" data-id="9">a</a>[cters][1] view 
      * character details like marriage, guilde membership and last login stopped working 
  * <a href="https://tibiadata.com/docs/v1/news/" data-type="page" data-id="16">News</a> view 
      * some news where returned blank, since formatting of spaces was corrupt
      * encoding of some strings caused call to fail 
  * <a href="https://tibiadata.com/docs/v1/highscores/" data-type="page" data-id="14">Highscores</a> view 
      * winter update broke call to highscores page 
  * <a href="https://tibiadata.com/docs/v1/worlds/" data-type="page" data-id="18">Worlds</a> view 
      * list of all worlds has been moved to an own array 

Credits once again to Stefan Ehlert who reported some of the&nbsp;issues in the API.  
Keep the reports coming and feel free to suggest new features too!

Regards,  
Tobias

 [1]: /doc-api-v1/characters/