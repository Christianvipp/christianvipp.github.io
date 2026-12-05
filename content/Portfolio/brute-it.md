---
title: "Brute It"
date: 2026-12-05
description: "A screenshot-based review of web credential exposure and privileged access on a TryHackMe Linux host."
---

## What changed between the two sessions

Two terminal captures show the impact of this lab particularly well. In the first, the prompt is `john@bruteit` after a successful SSH login. In the second, the hostname is the same and the prompt identifies the account as `root`. The latter capture also shows the contents of the root home directory. Together these establish both ordinary user access and administrative access on the lab host.

![Cropped terminal prompts from the two original captures showing the user and root sessions on bruteit](/images/bruteit/session-prompts.svg)

## What the web application exposed

The earlier captures show an administrative sign-in page and a subsequent view containing RSA private key material. A later SSH session opens under the user account. The security issue is the reach of the web exposure. A private authentication key was available to the web application even though it belonged to a different access boundary.

## What the privilege evidence shows

The privilege listing documents an elevated file-reading permission. Later captures show protected account data being processed and finally a root session. A permission that appears limited to reading can still have severe consequences when it reaches authentication records. The screenshots establish what happened on this host. They do not measure how frequently the same configuration occurs elsewhere.

## Remediation and verification

Revoke the exposed SSH key and issue a replacement generated and held outside the web application. Rotate affected credentials and review web and SSH authentication logs for unexpected use. Tighten the elevated permission so the user can read only the files needed for the task.

Two checks would close the loop: verify that the revoked key is rejected at login, and confirm from an ordinary user session that protected account records are unreadable. The captures end at the root session, so these checks remain proposed remediation.
