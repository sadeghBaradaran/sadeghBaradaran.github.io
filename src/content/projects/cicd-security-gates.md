---
title: CI/CD pipeline with security gates
summary: GitHub Actions builds the app, runs tests, scans images with Trivy, signs them with cosign, pushes to ECR, and bumps the Argo CD manifest.
proves: Shipping safely, not just deploying.
status: planned
order: 2
stack: [GitHub Actions, Trivy, cosign, Amazon ECR, Argo CD]
---

## Goal

A pipeline where an unscanned or unsigned image cannot reach the cluster.

## Planned scope

- Build and test in GitHub Actions, authenticating to AWS with OIDC.
- Trivy scan that fails the build on critical findings.
- cosign signing, push to ECR, then a commit that bumps the image tag Argo CD watches.

## Write-up

The full case study lands here when the pipeline is live.
