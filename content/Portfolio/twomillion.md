---
title: "TwoMillion — reconnaissance and API notes"
date: 2026-12-02T15:00:00+01:00
draft: false
description: "An in-progress Hack The Box investigation documenting invite-code generation, account creation, and early API enumeration."
categories: ["Hack The Box"]
tags: ["In progress", "Web", "API"]
---

**Platform:** Hack The Box · **Status:** In progress

> These notes cover reconnaissance and early API enumeration. The original record ends at a content-type validation error. No foothold, privilege escalation, or flags are documented here.

## Reconnaissance

I used RustScan to identify open ports, then followed up with Nmap to identify the exposed services and versions. The screenshots record the scan output.

![Initial RustScan results](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_08-57.png)
![Nmap service results](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_11-29.png)

The web service required a hostname, which I mapped to the target in my local hosts file before opening it on port `80`.

![Local hosts-file mapping](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_11-31.png)
![Web application landing page](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_11-32.png)

The site resembled an earlier Hack The Box interface. Directory discovery returned several routes. Registration required an invite code, and the `/invite` page did not reveal one directly. Inspecting its source exposed a JavaScript reference.

![Invite-page source](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_12-44.png)

## Invite-code generation

I inspected `/js/inviteapi.min.js` in a formatted view. It referenced `/api/v1/invite/how/to/generate`, so I requested that endpoint.

![Invite API JavaScript](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_12-50.png)
![Invite API request](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_12-52.png)

The JSON response identified ROT13 as the encoding of its message. Decoding it revealed an instruction to request `/api/v1/invite/generate`. ROT13 obscures text; it is not encryption.

![ROT13 response and decoded instruction](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_13-00.png)
![Invite-generation response](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_13-02.png)

The resulting code was Base64-encoded. After decoding it, I submitted the invite code and completed the registration flow through `/invite`, `/register`, and `/login` to `/home`.

![Encoded invite code](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_13-04.png)
![Registration page](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_13-08.png)
![Login page](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_13-10.png)
![Authenticated home page](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_13-11.png)

## API enumeration

The lab's access page offered connection-pack and regeneration actions that attempted to download an `.ovpn` file, but the download did not work in this recorded attempt. I continued by querying the API.

The `/api` route returned version information. A further GET request exposed application behavior related to administrator checks and VPN-file generation.

![API version response](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_19-15.png)
![API route response](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_19-18.png)

The `/api/v1/admin/auth` request returned `false`. A request to `/api/v1/admin/vpn/generate` returned HTTP `405 Method Not Allowed`; changing the method to POST returned `401 Unauthorized`.

![Administrator authorization response](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_19-31.png)

A POST request to `/api/v1/admin/settings/update` returned `405`. A subsequent PUT request progressed to a content-type validation error. This establishes that the endpoint handled the request differently by method; it does not establish an authorization bypass.

![Settings update validation response](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2024-01-06_19-34.png)

## Current outcome

The documented work reached an authenticated user session and identified several API behaviors. The investigation stops at the settings endpoint's content-type error. Later tests and any access beyond this point will be added only when recorded.
