---
title: GitOps platform on Kubernetes
summary: EKS provisioned with Terraform (reusing terraform-iac-stack modules), Argo CD deploying a small microservice app, Helm charts for dev and prod.
proves: IaC, Kubernetes and GitOps, the core of most DevOps job ads.
status: planned
order: 1
stack: [Terraform, AWS EKS, Argo CD, Helm]
---

## Goal

Stand up an EKS cluster from code and let Argo CD own everything that runs on it.

## Planned scope

- Provision EKS with Terraform, reusing the VPC and IAM modules from [terraform-iac-stack](https://github.com/sadeghBaradaran/terraform-iac-stack).
- Argo CD with an App of Apps layout deploying a small microservice app.
- Helm values for `dev` and `prod`.

## Write-up

This page becomes the case study once the project ships: architecture diagram, decisions, what broke, and a link to the repo.
