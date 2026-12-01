first enumeration with nmap 
```
# Nmap 7.93 scan initiated Thu May 11 22:03:22 2023 as: nmap -sC -sV -T4 -oN normal.txt -p 22,80 -Pn 10.10.251.46
Nmap scan report for incognito.com (10.10.251.46)
Host is up (0.16s latency).

PORT   STATE  SERVICE VERSION
80/tcp open   http    Apache httpd 2.4.29 ((Ubuntu))
|_http-title: Incognito
|_http-server-header: Apache/2.4.29 (Ubuntu)

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Thu May 11 22:03:35 2023 -- 1 IP address (1 host up) scanned in 13.42 seconds
```
got only one port open...

![[Pasted image 20230511221031.png]]
opening the IP on a browser, we got directed to a game service homepage, let play around.

![[Pasted image 20230511221130.png]]
after playing around, got to see a vhost/domain name. let's add it to our `/etc/hosts` file... opening the vhost on a browser, got the same page as the homepage. let's fuzz for subdomain using ffuf.

![[Pasted image 20230511221529.png]]
found a subdomain `dev`. let's add it to our `/etc/hosts` file. 

![[Pasted image 20230511221842.png]]
opening the subdomain on a browser, got a message `only for devs`. chcking page source, i got nothing. let's fuzz



