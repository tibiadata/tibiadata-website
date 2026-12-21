---
title: TibiaData API v2 released
date: 2017-12-15T06:00:27+00:00
categories:
  - Releases
  - TibiaData News
tags:
  - Allan Galarzaa
  - API
  - bugfix
  - change
  - ChangeLog
  - characters
  - feature
  - guilds
  - highscores
  - JSON
  - news
  - released
  - RESTful API
  - Stefan Ehlert
  - Tibia
  - TibiaData
  - v1
  - v2
  - worlds

---
**Today I can announce that version 2 of TibiaData API is released!**

Through our API, you can have access to an API providing information of <a href="https://tibiadata.com/docs/v2/characters/" data-type="page" data-id="233">characters</a>, <a href="https://tibiadata.com/docs/v2/guilds/" data-type="page" data-id="245">guilds</a>, <a href="https://tibiadata.com/docs/v2/highscores/" data-type="page" data-id="235">highscores</a>, <a href="https://tibiadata.com/docs/v2/houses/" data-type="page" data-id="250">houses</a>, <a href="https://tibiadata.com/docs/v2/news/" data-type="page" data-id="236">news</a> and all <a href="https://tibiadata.com/docs/v2/worlds/" data-type="page" data-id="244">worlds</a> of Tibia.  
You can based on the request provided by us build your own clients to retrieve the information you need.

### Changelog of TibiaData API v2 {#changelog-of-tibiadata-api-v2.wp-block-heading}

#### Changes compared to v1 {#changes-compared-to-v1.wp-block-heading}

  * <a href="https://tibiadata.com/docs/v2/characters/" data-type="page" data-id="233">Characters</a> view 
      * more details on the house
      * status flag on character itself
      * minor modifications of the json data 
  * <a href="https://tibiadata.com/docs/v2/guilds/" data-type="page" data-id="245">Guilds</a> view 
      * one new subrequest providing information about wars
      * adding flags 
          * open / closed for applications
          * in war
          * online and offline players
          * disbanded warning
          * &#8230; 
      * showing url to guild logo
      * changes to guildhall information
      * minor modifications of the json data 
  * <a href="https://tibiadata.com/docs/v2/highscores/" data-type="page" data-id="235">Highscores</a> view 
      * request returns all 300 top ranks on one single request
      * option to filter on vocation
      * adding keys to show filtered values at top
      * minor modifications of the json data 
  * <a href="https://tibiadata.com/docs/v2/houses/" data-type="page" data-id="250">Houses</a> view 
      * new requests providing information about houses from tibia.com 
  * <a href="https://tibiadata.com/docs/v2/news/" data-type="page" data-id="236">News</a> view 
      * separation of requests for newstickers and latestnews
      * fixing a couple of formattings of html content
      * minor modifications of the json data 
  * <a href="https://tibiadata.com/docs/v2/worlds/" data-type="page" data-id="244">Worlds</a> view 
      * minor modifications of the json data 
  * Overall changes 
      * all integers should be formatted as integers instead of strings
      * requests contains version number, execution time, last updated and a timestamp
      * requests are cached on various lengths of minutes depending on what type it is
      * improvement in response time and optimizing of code 

Report to us, if you find something that is not correct.  
Suggest to us, if you are missing some feature and we&#8217;ll implement it.

Thanks to our testers Allan Galarzaa,&nbsp;Damian Busz and Stefan Ehlert and one big thanks thanks to all guys, who made any suggestions or reported issues of the previous API v1!

Try it yourself!

Regards,  
Tobias