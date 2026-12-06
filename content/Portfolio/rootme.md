---
title: "RootMe"
date: 2026-12-06
description: "An upload filter and a privileged interpreter allowed two distinct increases in access on a TryHackMe lab host."
---

## The upload directory allowed execution

The application rejected the first script submitted through its upload form. It accepted the same type of content under a different filename extension. When the uploaded file was requested, the server executed it. The resulting session ran as the web service account, establishing that a visitor could run code with that account’s permissions.

## A local interpreter ran with elevated privileges

The web account could access a Python interpreter configured with the set-user-ID permission. The investigation ended with identity checks showing a root session on the lab host. This finding matters independently of the upload form because another process with ordinary local access could encounter the same privileged executable.

## Remediation and verification

Store uploads outside executable web paths and serve them as inert data. Limit accepted formats to those the application needs and validate their contents. Verify that an allowed file can still be downloaded and that a harmless test file cannot execute from the upload location.

Remove the set-user-ID permission from the interpreter and check other privileged executables against the host’s approved configuration. From an ordinary account, verify that the interpreter retains the caller’s identity.

*Scope and attribution.* One TryHackMe Easy lab host, as identified in the original notes. The author credits RevShells and GTFOBins as reference material. The notes and captures document the access obtained. The proposed fixes were not tested.
