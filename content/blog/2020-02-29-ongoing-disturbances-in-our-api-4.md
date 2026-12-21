---
title: Ongoing disturbances in our API
date: 2020-02-29T10:32:42+00:00
categories:
  - TibiaData News

---
We had some disturbances regarding the API to be offline for a short period including an SSL cert to be faulty.

The reason for this was that I was trying to implement a load-balancer to offload SSL termination from the API, but there was an unexpected period of DNS info cached and the load-balancer did not handle the requests properly.

Now everything is back in place as supposed and requests are rattling as normal.  
Sorry for that 🙂

Kind regards,  
Tobias