---
title: Incident and cost write-up
summary: Break the system on purpose (kill a node, fill a disk, deploy a bad image), then document detection, the fix and the postmortem. Add a cost breakdown with Infracost.
proves: SRE thinking. This is what interviewers ask about.
status: planned
order: 4
stack: [Chaos testing, Postmortem, Infracost]
---

## Goal

Show how the platform fails, how fast it is noticed, and what it costs to run.

## Planned scope

- Three failure drills: node loss, disk pressure, bad image rollout.
- For each: what alerted, time to detect, the fix, and a blameless postmortem.
- Monthly cost breakdown of the whole platform with Infracost.

## Write-up

The postmortems will also be published on the blog.
