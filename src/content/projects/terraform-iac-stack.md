---
title: Terraform IaC stack
summary: Reusable AWS stack with VPC, EC2, S3 and IAM modules, S3 + DynamoDB remote state, and dev, staging and prod environments.
proves: Modular, environment-aware Terraform with safe shared state.
status: shipped
order: 5
stack: [Terraform, AWS, S3, DynamoDB]
repo: https://github.com/sadeghBaradaran/terraform-iac-stack
---

## What it is

A reusable Terraform stack that provisions core AWS infrastructure with a remote backend for team workflows.

## How it is built

- **Remote backend:** an S3 bucket for state, with DynamoDB locking and encryption.
- **Modules:** `vpc`, `ec2`, `s3` and `iam`, wired together by the root module.
- **Environments:** `dev`, `staging` and `prod` wrappers with their own variable files.
- **Tagging:** one common tagging strategy applied to every resource.

## Why it matters

This is the base the GitOps platform project builds on: the EKS cluster reuses these network and IAM modules instead of starting over.
