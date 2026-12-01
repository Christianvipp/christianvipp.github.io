first enumeration with nmap

```shell
# Nmap 7.94 scan initiated Thu Aug 17 21:18:13 2023 as: nmap -p- --min-rate 1000 -oN fulltcp.txt -v -Pn thomaswreath.thm
Nmap scan report for thomaswreath.thm (10.200.73.200)
Host is up (0.17s latency).
Not shown: 65402 filtered tcp ports (no-response), 128 filtered tcp ports (host-unreach)
PORT      STATE  SERVICE
22/tcp    open   ssh
80/tcp    open   http
443/tcp   open   https
9090/tcp  closed zeus-admin
10000/tcp open   snet-sensor-mgmt

Read data files from: /usr/bin/../share/nmap
# Nmap done at Thu Aug 17 21:20:24 2023 -- 1 IP address (1 host up) scanned in 131.37 seconds
```
first ran full port scan, let's run nmap default scripts.

```shell
# Nmap 7.94 scan initiated Thu Aug 17 21:22:18 2023 as: nmap -sC -sV -T4 -oN normal.txt -p 22,80,443,9090,10000 -O -Pn thomaswreath.thm
Nmap scan report for thomaswreath.thm (10.200.73.200)
Host is up (0.18s latency).

PORT      STATE  SERVICE    VERSION
22/tcp    open   ssh        OpenSSH 8.0 (protocol 2.0)
| ssh-hostkey: 
|   3072 9c:1b:d4:b4:05:4d:88:99:ce:09:1f:c1:15:6a:d4:7e (RSA)
|   256 93:55:b4:d9:8b:70:ae:8e:95:0d:c2:b6:d2:03:89:a4 (ECDSA)
|_  256 f0:61:5a:55:34:9b:b7:b8:3a:46:ca:7d:9f:dc:fa:12 (ED25519)
80/tcp    open   http       Apache httpd 2.4.37 ((centos) OpenSSL/1.1.1c)
|_http-title: Did not follow redirect to https://thomaswreath.thm
|_http-server-header: Apache/2.4.37 (centos) OpenSSL/1.1.1c
443/tcp   open   ssl/http   Apache httpd 2.4.37 ((centos) OpenSSL/1.1.1c)
|_http-server-header: Apache/2.4.37 (centos) OpenSSL/1.1.1c
|_http-title: Thomas Wreath | Developer
| tls-alpn: 
|_  http/1.1
| ssl-cert: Subject: commonName=thomaswreath.thm/organizationName=Thomas Wreath Development/stateOrProvinceName=East Riding Yorkshire/countryName=GB
| Not valid before: 2023-08-17T19:50:12
|_Not valid after:  2024-08-16T19:50:12
| http-methods: 
|_  Potentially risky methods: TRACE
|_ssl-date: TLS randomness does not represent time
9090/tcp  closed zeus-admin
10000/tcp open   http       MiniServ 1.890 (Webmin httpd)
|_http-title: Site doesn't have a title (text/html; Charset=iso-8859-1).
Aggressive OS guesses: HP P2000 G3 NAS device (93%), Linux 3.1 (88%), Linux 3.16 - 4.6 (88%), Linux 4.4 (88%), MikroTik RouterOS 3.19 (88%), MikroTik RouterOS 6.34 (88%), MikroTik RouterOS 6.4 (88%), Linux 2.6.32 - 3.13 (87%), AVM FRITZ!Box (FritzOS 6.20) (87%), MikroTik RouterOS 6.32.1 (87%)
No exact OS matches for host (test conditions non-ideal).

OS and Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Thu Aug 17 21:23:11 2023 -- 1 IP address (1 host up) scanned in 52.53 seconds
```
cool we know what service is running on those port

![[Pasted image 20230817213116.png]]
we noticed a webserver running on port 10000, opening it on a browser, we can see that it is running `MiniServ 1.890 (Webmin httpd)`. let's check for public exploit.

![[Pasted image 20230817213312.png]]
found a github exploit, 

![[Pasted image 20230817213627.png]]
running the exploit we got an unauth RCE. let's get a reverse shell.

![[Pasted image 20230817215110.png]]
ran the exploit and got a reverse shell.

