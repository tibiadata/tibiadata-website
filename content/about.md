---
title: About this site
layout: info
eyebrow: About TibiaData
sectionTitle: The project
sidebar:
  title: Explore more
  links:
    - title: Assets
      icon: collection
      description: Browse JSON data for worlds, creatures, spells, and more.
      text: Explore assets
      url: https://assets.tibiadata.com/
    - title: Service status
      icon: activity
      description: Check the status of TibiaData services.
      text: View status
      url: https://status.tibiadata.com/
    - title: Get in touch
      icon: chat-dots
      description: Have a question or feedback? We'd love to hear from you.
      text: Contact us
      url: /contact/
cards:
  - title: What we do
    icon: braces
    body: |
      We serve information from Tibia's official website,
      [tibia.com](https://www.tibia.com/), in JSON format. The API provides data
      about characters, guilds, highscores, houses, news, worlds, and more. You
      can build your own client to retrieve the information you need.

      Visit the [API documentation](https://docs.tibiadata.com/) to get started.
  - title: How was the site built?
    icon: code-square
    body: |
      The [API is written in Go](https://github.com/TibiaData/tibiadata-api-go).
      We use Kong as an API gateway and Cloudflare for caching. This website is
      built with Hugo.
  - title: What hosting do you use?
    icon: cloud
    body: |
      Our services run on Hetzner Cloud and are deployed in Kubernetes across
      datacenters in Nuremberg and Falkenstein, Germany, and Helsinki, Finland.

      You can try Hetzner Cloud using our
      [referral link](https://hetzner.cloud/?ref=mfxuGaPruY7L).
timeline:
  # Sources for the early milestones:
  # https://tibiadata.com/2016/05/tibiadata-api-v1-released/
  # https://tibiadata.com/blog/page/15/
  - date: "2016-05-08"
    title: TibiaData API launches
    description: The first version makes Tibia data available through a REST API.
  - date: "2017-11-06"
    title: A supported fansite
    description: TibiaData joins the Tibia supported fansite program.
  - date: "2017-12-15"
    title: API v2 is released
    description: The API expands with house data and more detailed responses.
  # https://tibiadata.com/2021/12/tibiadata-has-gone-open-source/
  - date: "2021-12-21"
    title: Going open source
    description: TibiaData shares the API v3 rewrite publicly on GitHub.
  # https://tibiadata.com/2022/02/tibiadata-release-v0-6-1/
  - date: "2022-02-27"
    title: A new home for assets
    description: The API switches asset downloads to assets.tibiadata.com.
  # https://github.com/tibiadata/tibiadata-api-go/releases/tag/v3.0.0
  # https://tibiadata.com/2022/03/tibiadata-api-v3-released/
  - date: "2022-03-01"
    title: API v3 is released
    description: A rewrite in Go brings new endpoints and generated documentation.
  # https://github.com/tibiadata/tibiadata-helm-charts/releases/tag/tibiadata-api-go-0.1.0
  - date: "2023-07-27"
    title: Helm chart released
    description: TibiaData publishes its first API Helm chart for Kubernetes deployments.
  # https://github.com/tibiadata/tibiadata-api-go/releases/tag/v4.0.0
  - date: "2023-12-01"
    title: API v4 is released
    description: A major update introduces new error handling and revised data structures.
  # Ten years after the API v1 launch on 8 May 2016.
  - date: "2026-05-08"
    title: Ten years of TibiaData
    description: A decade since the first TibiaData API release.
  # https://github.com/tibiadata/tibiadata-api-go/releases/tag/v5.0.0
  - date: "2026-10-23"
    title: API v5 is released
    description: Fansite API integration brings more accurate character data.
---

TibiaData is a private, long-term project providing a RESTful API.
