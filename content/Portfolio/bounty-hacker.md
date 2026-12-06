---
title: "Bounty Hacker"
date: 2026-12-05
description: "How an anonymous file share exposed information that was also useful for remote login."
---

## What the public share revealed

The lab host offered FTP, SSH, and HTTP. Anonymous FTP access exposed two readable text files. One resembled a list of candidate passwords. The other was a task list signed with a local account name. These files mattered together: the notes document a successful SSH login to the account and access to a file in its desktop directory.

## Why the user session mattered

The account was allowed to run an archiving utility with administrative privileges. The final terminal capture records a root session on the lab host. This elevated permission was a separate control failure: removing the public files would close the initial exposure while leaving the same risk for anyone who already held that account.

## Remediation and acceptance checks

Remove the two files from anonymous access, rotate the exposed credentials, and review FTP downloads alongside SSH authentication logs. Restrict administrative backup work to a narrowly scoped job under a dedicated identity. Verify both boundaries separately: an anonymous client should be unable to retrieve sensitive files, and the ordinary account's effective policy should contain only the backup operations it needs.

*Scope: one TryHackMe Easy lab host, as identified in the author's notes. The captures document access; remediation was not tested.*
