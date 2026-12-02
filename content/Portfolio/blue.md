---
title: "Blue"
date: 2026-12-02T10:00:00+01:00
draft: false
description: "An Easy, retired Hack The Box lab covering SMB enumeration and exploitation."
categories: ["Hack The Box"]
tags: ["Easy", "Windows", "SMB"]
---

**Platform:** Hack The Box · **Difficulty:** Easy · **Status:** Retired

## Reconnaissance

I used RustScan to identify exposed TCP services. The results included ports `135`, `139`, and `445`, along with other open ports. Ports `139` and `445` made SMB a useful starting point for further investigation.

![Initial RustScan results](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-47.png)

## Service and vulnerability enumeration

I followed up with Nmap to identify services and versions on the open ports. The scan used `-O` for operating system detection and `-T4` as its timing template.

![Nmap service scan](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-47_1.png)

![Nmap scan details](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-47_2.png)

I then focused the Nmap checks on SMB. An `enum4linux` run did not produce information that advanced this investigation.

![SMB enumeration results](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-48.png)

The SMB vulnerability check reported a high-severity, potential remote code execution issue affecting SMBv1. At this stage, the scan was an indication of exposure; exploitation provided the practical confirmation.

![Reported SMB vulnerability](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-03.png)

## Exploitation with Metasploit

I located the corresponding Metasploit module and configured its target and callback settings:

| Setting | Purpose |
| --- | --- |
| `RHOSTS` | Target address |
| `RPORT` | Target SMB port, normally `445` |
| `LHOST` | Attacker address for the callback |
| `LPORT` | Callback listener port |

![Metasploit configuration](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-51.png)

Running the module returned a Meterpreter session. I checked the session identity with `getuid`, which reported `NT AUTHORITY\\SYSTEM`. The session therefore already had system-level privileges; a separate privilege escalation step was unnecessary. I accessed the administrator's desktop and retrieved the root flag.

![Meterpreter session](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-18.png)

![Privilege check and flag](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-24.png)

## Alternative public exploit

I also tested the public [Win7Blue exploit](https://github.com/d4t4s3c/Win7Blue). After cloning it to the attacker machine, I made the relevant file executable and reviewed its target architecture and network parameters before running it.

![Cloned exploit](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-45.png)

![Executable permission](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-34.png)
![Exploit options](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-36.png)

I supplied the target address, attacker address, and listener port, then started a Netcat listener to receive the callback. This route also returned a shell with `NT AUTHORITY\\SYSTEM` privileges.

![Target and callback configuration](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-45_1.png)

![Netcat listener and resulting shell](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-55.png)

## Outcome

Both documented approaches yielded system-level access in this retired lab. The SMB scan suggested a vulnerability, while the returned sessions confirmed exploitability on this target.
