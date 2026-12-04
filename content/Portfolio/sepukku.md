---
title: "Sepukku"
date: 2026-12-04
description: "A lab investigation into exposed authentication material and the limits of a restricted shell."
---

## Two exposures with different outcomes

The web service exposed a private key and a file containing possible credentials. The key was a finding in its own right, although the notes record no successful login with it. The second file had a confirmed impact. One of its entries was accepted for an SSH account.

## Where the investigation ended

The session reached the user's home directory and the local flag. The account opened in a restricted shell, but the session could run commands beyond that restriction. The notes end during further inspection. The evidence supports user-level access.

## Closing the gap

Remove authentication material from served directories and backups exposed by the web service. Revoke the exposed key and rotate the accepted password. Review SSH authentication records for use of the account. Enforce the account's intended permissions at the operating-system level, then verify those limits in a fresh session.
