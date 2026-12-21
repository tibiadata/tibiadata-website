---
title: Deploy TibiaData with Helm
date: 2023-07-27T19:41:38+00:00
categories:
  - TibiaData News
tags:
  - API
  - CI/CD
  - GitHub
  - helm
  - helm-chart
  - JSON
  - K8s
  - Kubernetes
  - RESTful API
  - Tibia
  - TibiaData

---
Deploying applications on a Kubernetes cluster can be a complex and time-consuming process, requiring manual configurations of deployments, services, and other resources. However, with the advent of Helm the deployment of TibiaData has become significantly easier.

All our charts are available through <a href="https://charts.tibiadata.com" target="_blank" rel="noreferrer noopener">charts.tibiadata.com</a>.

Add the helm-chart repository  
`helm repo add tibiadata https://charts.tibiadata.com`

Search for charts  
`helm repo search tibiadata`

The charts-repository is located on our GitHub at <a rel="noreferrer noopener" href="https://github.com/TibiaData/tibiadata-helm-charts" target="_blank">https://github.com/TibiaData/tibiadata-helm-charts</a>.

Kind regards,  
Tobias