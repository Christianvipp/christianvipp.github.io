---
title: "Valentine — initial reconnaissance"
date: 2026-12-02T15:00:00+01:00
draft: false
description: "An in-progress Hack The Box Valentine lab note containing the initial port-discovery evidence."
categories: ["Hack The Box"]
tags: ["Easy", "In progress", "Reconnaissance"]
---

**Platform:** Hack The Box · **Difficulty:** Easy · **Status:** In progress

> This is the initial reconnaissance record. The uploaded note stops before service-version results, exploitation, or flags. Those stages are not yet documented.

## Port discovery

I ran RustScan against the target to identify open ports. The original note reports two exposed services, associated with SSH and HTTP; the scan screenshot below is the primary evidence for the port numbers.

![Valentine initial port scan](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-08-26_20-56.png)

## Next recorded step

The note indicates that Nmap service and version detection was the intended follow-up, but it does not include that output or any subsequent observations. This entry will be expanded when the remaining evidence and write-up are available.
