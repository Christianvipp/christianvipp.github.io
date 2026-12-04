---
title: "LazySysAdmin"
date: 2026-12-04
description: "How a read-only backup share exposed a WordPress administrative account."
---

## A backup crossed the access boundary

The most consequential finding in this lab was a readable copy of the web root on a Samba share. The share denied writes, but it included the WordPress configuration. A credential found there also worked at the WordPress administrative login. Someone with access to the backup could therefore do more than read a copy of the site.

## What the evidence supports

The notes record a successful administrative login, a change to an active theme, and a shell running in the web service context. They also record access to the local flag. The last confirmed result is access under the service account. The privilege escalation investigation ends before a root result is documented.

## What to fix and verify

Restrict backup access to the backup identity and authorized operators. Rotate the exposed credential everywhere it was accepted and give the application database account its own secret. Disable theme editing in production. To validate the repair, check the share permissions as an ordinary user and confirm that the retired credential is rejected by WordPress.
