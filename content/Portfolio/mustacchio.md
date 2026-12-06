---
title: "Mustacchio"
date: 2026-12-05
description: "An exposed account backup, unsafe XML handling, and a privileged helper broke separate access boundaries."
---

## Credentials in a public backup

The lab served a public website and a separate administrative interface. A backup file inside a public asset directory exposed account data, including a password hash. The case notes then record a successful login to the administrative interface. A password hash in a downloadable backup remains sensitive even when the file contains no plaintext password.

## The administrative interface could read local data

The comment feature processed XML and allowed the server to resolve external entities. The resulting local file disclosure exposed authentication material. The notes record access to a local user account over SSH. This crossed a second boundary: access to the application became access to the operating system.

## An elevated log reader trusted its environment

A privileged helper intended to display a service log resolved a supporting program through its caller's environment. The final capture records root access. Limiting which log a helper displays is insufficient if an ordinary user can influence which executable it launches.

Remove backup artifacts from served directories and revoke exposed authentication material. Configure the XML parser to reject external entities and test that it returns no local file content. Replace the elevated helper with a narrowly scoped log-reading permission or an unprivileged service. Check the effective permissions from an ordinary account after deployment.

*Scope: one lab host. The evidence supports administrative application access, a user session, and root access. The controls above are proposed fixes.*
