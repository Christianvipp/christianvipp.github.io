---
title: "Res"
date: 2026-12-05
description: "A writable boundary between Redis and the web service led to execution under the web identity."
---

## Two services shared a filesystem boundary

The web endpoint initially served a default Apache page. The more consequential observation was that the reachable Redis service could write into a directory served by Apache. The notes record execution in the web service context. This demonstrates a failure of isolation between the two services on this host.

## File access and root access were separate findings

A privileged utility available on the host could read protected files. The first administrative-impact finding was disclosure: reading a root-owned file established a read capability. Later evidence records access to a local account with broad administrative rights and then a root session. These outcomes require separate fixes because restricting the database's filesystem access does not correct a local privilege misconfiguration.

## Remediation and acceptance checks

Limit Redis network access to its intended clients and require authenticated access. Give Redis a dedicated writable data directory and deny its identity write access to served or executable web content. Remove unnecessary elevated utility permissions, rotate exposed local credentials, and narrow the account's administrative policy.

Verify the service boundary from the Redis identity, then inspect the local account's effective permissions independently. Success means database persistence still works while the web root and protected account files remain inaccessible to identities that do not need them.

*Scope: one TryHackMe Easy lab host, as identified in the notes. The source notes credit HackTricks for general Redis background. The outcomes above come from the lab notes and captures; remediation was not tested.*
