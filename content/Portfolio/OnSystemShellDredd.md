+++
title = "Onsystemshelldredd"
date = 2024-10-14T16:25:52-04:00
draft = false
+++

**Platform:** Proving Grounds · **Difficulty:** Easy

## Reconnaissance

RustScan reported two open ports. The original note lists port `2` and port `61000`; the subsequent FTP scan should be checked against the screenshot to confirm the FTP port.

![Rustscan result](/images/ksnip_20231106-031514.png)

## Service identification

Nmap identified FTP but did not identify the service on port `61000`, including in a targeted follow-up scan.

![Nmap scan 1](/images/ksnip_20231106-032314.png)
![Nmap scan 2](/images/ksnip_20231106-032614.png)

## Enumeration

The FTP service permitted anonymous login.
Inside `.hannah`, I found an `id_rsa` private key and downloaded it to the attacker machine.

![FTP enumeration](/images/ksnip_20231106-032534.png)

The key suggested the username `hannah`. A Telnet connection to port `61000` revealed an SSH banner, providing a way to test it.

![SSH banner grab](/images/ksnip_20231106-032656.png)

## Initial access

I authenticated as `hannah` over SSH with the recovered key.
The first flag was in `hannah`'s home directory.

![First flag](/images/ksnip_20231106-032803.png)

## Privilege escalation

I ran LinPEAS and investigated the root-owned `cpulimit` binary under `/usr/bin/`.

![Privilege escalation binary](/images/ksnip_20231106-032846.png)

I reviewed the binary's usage and its permissions. The original sequence includes `chmod +s`; the screenshot is needed to establish exactly how that permission change was allowed.

![Setting UID/GID bits](/images/ksnip_20231106-033356.png)

I then ran `/bin/bash -p`, which returned a root shell.

## Outcome

Anonymous FTP exposed a private SSH key, and the later local permissions path led to root access. The precise role of `cpulimit` and `chmod +s` warrants verification against the recorded command output.
