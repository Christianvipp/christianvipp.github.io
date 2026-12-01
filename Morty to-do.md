Target: 10.150.150.57
first enumeration with nmap
```shell
# Nmap 7.94 scan initiated Sun Sep  3 19:54:18 2023 as: nmap -sC -sV -T4 -oN normal.txt -p 22,80,53 -Pn 10.150.150.57
Nmap scan report for 10.150.150.57
Host is up (0.17s latency).

PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 8.2p1 Ubuntu 4 (Ubuntu Linux; protocol 2.0)
| ssh-hostkey: 
|   3072 e8:60:09:66:aa:1f:e8:76:d8:84:16:18:1c:e4:ee:32 (RSA)
|   256 92:09:d3:0e:f9:47:48:03:9f:32:9f:0f:17:87:c2:a4 (ECDSA)
|_  256 1d:d1:b3:2b:24:dc:c2:8a:d7:ca:44:39:24:c3:af:3d (ED25519)
53/tcp open  domain  ISC BIND 9.16.1 (Ubuntu Linux)
| dns-nsid: 
|_  bind.version: 9.16.1-Ubuntu
80/tcp open  http    Apache httpd 2.4.41
|_http-server-header: Apache/2.4.41 (Ubuntu)
|_http-title: Index of /
| http-ls: Volume /
| SIZE  TIME              FILENAME
| 147   2020-06-10 11:25  note.html
|_
Service Info: Host: 127.0.1.1; OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Sun Sep  3 19:54:35 2023 -- 1 IP address (1 host up) scanned in 17.26 seconds
```

![[Pasted image 20230903195653.png]]
a web server running on port 80, opening it on a browser, we got to a page hosting an html file. 

![[Pasted image 20230903195759.png]]
cool checking the content of the html file, we got to see a vhost domain `mortysserver.com`. add it to `/etc/hosts` file.

![[Pasted image 20230903195939.png]]
opening the domain with our browser, we got directed to a welcome page and also a potential password `Fl4sk#!`. let's keep it some where. tried fuzzing, got nothing.

```shell
┌──(n16hth4wk👽n16hth4wk-sec)-[~/Documents/PTD/Morty]
└─$ dig @10.150.150.57 mortysserver.com axfr

; <<>> DiG 9.18.16-1-Debian <<>> @10.150.150.57 mortysserver.com axfr
; (1 server found)
;; global options: +cmd
mortysserver.com.       900     IN      SOA     10.150.150.57. email.mortysserver.com. 1 900 900 604800 900
mortysserver.com.       900     IN      NS      10.150.150.57.
rickscontrolpanel.mortysserver.com. 900 IN A    10.150.150.57
mortysserver.com.       900     IN      SOA     10.150.150.57. email.mortysserver.com. 1 900 900 604800 900
;; Query time: 179 msec
;; SERVER: 10.150.150.57#53(10.150.150.57) (TCP)
;; WHEN: Sun Sep 03 20:06:02 WAT 2023
;; XFR size: 4 records (messages 1, bytes 212)

```
tried dns zone transfer and cool we got a subdomain. let's add to `/etc/hosts` file.

![[Pasted image 20230903200815.png]]
opening the new subdomain on a browser, we got redirected to a `phpmyadmin`

![[Pasted image 20230903213808.png]]
going ack to the web page, we got an image. 

![[Pasted image 20230903213844.png]]
downloaded the image and used steghide to extract the hidden content. `rick:WubbaLubbaDubDub1!`.

![[Pasted image 20230903213930.png]]
using the creds, was able to login phpmyadmin with the creds found.

