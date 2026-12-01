first enumeration with nmap 

```
# Nmap 7.94 scan initiated Thu Jul  6 23:03:01 2023 as: nmap -sC -sV -T4 -oN normal.txt -p 22,80 -Pn 192.168.163.94
Nmap scan report for 192.168.163.94
Host is up (0.85s latency).

PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 7.6p1 Ubuntu 4ubuntu0.3 (Ubuntu Linux; protocol 2.0)
| ssh-hostkey: 
|   2048 6e:ce:aa:cc:02:de:a5:a3:58:5d:da:2b:ef:54:07:f9 (RSA)
|   256 9d:3f:df:16:7a:e1:59:58:84:4a:e3:29:8f:44:87:8d (ECDSA)
|_  256 87:b5:6f:f8:21:81:d3:3b:43:d0:40:81:c0:e3:69:89 (ED25519)
80/tcp open  http    Apache httpd 2.4.29 ((Ubuntu))
|_http-title: Assertion
|_http-server-header: Apache/2.4.29 (Ubuntu)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Thu Jul  6 23:03:14 2023 -- 1 IP address (1 host up) scanned in 13.64 seconds
```

![[Pasted image 20230706234723.png]]
a web server's running on port 80, opening it on a browser, got directed to a gym/fitness service web page 