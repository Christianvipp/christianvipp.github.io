First enumeration with nmap 

```
nmap -sC -sV -oN normal.tcp -p 22,80 -Pn <IP>
```

```
# Nmap 7.93 scan initiated Thu Jan 12 13:17:12 2023 as: nmap -sC -sV -oN normal.tcp -p 22,80 -Pn 10.10.227.120
Nmap scan report for 10.10.227.120
Host is up (0.18s latency).

PORT   STATE SERVICE VERSION
22/tcp open  http    Apache httpd 2.4.10 ((Debian))
|_http-title: Jack-of-all-trades!
|_ssh-hostkey: ERROR: Script execution failed (use -d to debug)
|_http-server-header: Apache/2.4.10 (Debian)
80/tcp open  ssh     OpenSSH 6.7p1 Debian 5 (protocol 2.0)
| ssh-hostkey: 
|   1024 13b7f0a114e2d32540ff4b9460c5003d (DSA)
|   2048 910cd643d940c388b1be350bbcb99088 (RSA)
|   256 a3fb09fb5080718f931f8d43971edcab (ECDSA)
|_  256 6521e74e7c5ae7bcc6ff68caf1cb75e3 (ED25519)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Thu Jan 12 13:17:56 2023 -- 1 IP address (1 host up) scanned in 43.26 seconds
```

As we can see the above http is on port 22 while ssh is on port 80 😂... one could miss this. now let's enumerate http.

![[Pasted image 20230112135957.png]]

We discover a webserver running on port 22. After opening it in a browser, got an error. i did some googling on how to resolve that issue. 

![[Pasted image 20230112140242.png]]

Finnaly was able to correct the error , we are directed to a welcome homepage for `jack-of-all-trade`.

![[Pasted image 20230112140809.png]]

checking the source page of web service, we can see some encoded html comment.

```
<!--Note to self - If I ever get locked out I can get back in at /recovery.php! -->
			<!--  UmVtZW1iZXIgdG8gd2lzaCBKb2hueSBHcmF2ZXMgd2VsbCB3aXRoIGhpcyBjcnlwdG8gam9iaHVudGluZyEgSGlzIGVuY29kaW5nIHN5c3RlbXMgYXJlIGFtYXppbmchIEFsc28gZ290dGEgcmVtZW1iZXIgeW91ciBwYXNzd29yZDogdT9XdEtTcmFxCg== -->
```

![[Pasted image 20230112141720.png]]

decoded the encoding from base64 and got the password `u?WtKSraq`. let's go to the `/recovery.php` directory.

![[Pasted image 20230112141905.png]]

input the required data and submitted. the server did not return any response. let's check the source page 

![[Pasted image 20230112142200.png]]

as we can see there's another html comment containing some encoded characters. analysing the encoding and found out that it is a base32 encoding 