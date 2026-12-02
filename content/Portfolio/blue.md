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
Started with a rust-scan to check for open ports on the target system. Our scan result shows, we have quite amount of ports: 135,139,445.  and some other open ports. 
![Blue lab screenshot 1](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-47.png)

## Enumeration
I ran a nmap scan to enumerate the open ports for services and versions and operating system identification using the -O flag in nmap and i set the timing template to T4 so it can run quite fast. ![Blue lab screenshot 2](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-47_1.png)
![Blue lab screenshot 3](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-47_2.png)

 I  performed an nmap scan on the open smb port to enumerate and identify potential vulnerabilities. i also ran a enum4linux scan but didn't get any good information back so i continued with the enumeration
 
 ![Blue lab screenshot 4](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-48.png)

The scan result came back with a vulnerability scored HIGH and its a potential remote code execution in the smb server version 1. We also get information about the exploit plus some additional information! 

Researching it gave me an information that the exploit is included in the metasploit exploit modules.


This is the vulnerability description.  ![Blue lab screenshot 5](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-03.png)

## Exploitation
i will fire metasploit. After searching for the exploit and getting it, i proceeded to set the necessary information metasploit needed to cary out a successful exploit on the target system: 

RHOST : Target's ip
RPORT : Target's port ( default to 445/smb)
LHOST : Attacker's ip
LPORT: Attacker's port to listen on
 and type run.
 ![Blue lab screenshot 6](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_11-51.png)

Metasploit successfully exploited the target giving us a meterpreter shell to the target. let's enumerate futher.![Blue lab screenshot 7](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-18.png)

Running getuid command gives an output that we are NT AUTHORITY  which is the highest level user in a windows system similar to root user on linux systems.

Sotherefore we do not need to enumerate for privilege escalation. Navigated to the admin ddesktop directory and got the root flag.![Blue lab screenshot 8](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-24.png)

We can also perform a this attack using a public exploit on availabe on the web, After 1 search i got this github page    https://github.com/d4t4s3c/Win7Blue . 

i cloned the repo to my attacker's machine and gave it the executable permissions.

![Blue lab screenshot 9](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-45.png)



i gave the file executable permissions.
![Blue lab screenshot 10](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-34.png)

Now, let's run the exploit and exploit the target.

We get some vital information we need to specify for the exploit to work because in some cases the exploit might not work if we specify the wrong target architecture. ![Blue lab screenshot 11](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-36.png)

We also get to input the target's ip and the attacker's ip which is mine and the lport which the port i want to listen on, similar to metapsloit right? 


![Blue lab screenshot 12](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-45_1.png)

Make sure to setup a netcat listener so you can get the request before you run the exploit.
![Blue lab screenshot 13](https://raw.githubusercontent.com/Christianvipp/christianvipp.github.io/main/2023-09-17_12-55.png)

i got a shell and we are nt authority, thank you for reading. Till next time hackers.
