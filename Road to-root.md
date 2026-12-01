First enumeration with nmap 

`nmap -sC -sV -oN normal.tcp -Pn <IP>`

```
# Nmap 7.93 scan initiated Thu Jan 12 13:38:40 2023 as: nmap -sC -sV -oN normal.tcp -p 22,80 -Pn 10.10.21.34
Nmap scan report for skycouriers.thm (10.10.21.34)                               
Host is up (0.17s latency).
                                                                                   
PORT   STATE SERVICE VERSION                                                       
22/tcp open  ssh     OpenSSH 8.2p1 Ubuntu 4ubuntu0.2 (Ubuntu Linux; protocol 2.0)
| ssh-hostkey:                                                                     
|   3072 e6dc8869dea1738e845ba13e279f0724 (RSA)
|   256 6bea185d8dc79e9a012cdd50c5f8c805 (ECDSA)
|_  256 ef06d7e4b165156e9462ccddf08a1a24 (ED25519)     
80/tcp open  http    Apache httpd 2.4.41 ((Ubuntu))
|_http-title: Sky Couriers                                                                                                                                            
|_http-server-header: Apache/2.4.41 (Ubuntu)                                                                                                                          
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
                                                                                   
Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Thu Jan 12 13:38:53 2023 -- 1 IP address (1 host up) scanned in 12.85 seconds
```

as we can see we have port 80 (http) service open, let's check it out. add skycouriers.thm to hosts file.

![[Pasted image 20230112212252.png]]

After opning the IP on a browser, we got directed to an homepage for a `sky courier` service. let's burst hidden directories.

```
┌──(n16hth4wk㉿n16hth4wk-sec)-[~/Documents/THM/Road]
└─$ ffuf -u "http://10.10.42.238/FUZZ" -w /usr/share/seclists/Discovery/Web-Content/directory-list-lowercase-2.3-medium.txt -fc 403 -fs 0 -ic -r -e .txt,.zip,.php,.ba
k,.sql,.sh

        /'___\  /'___\           /'___\       
       /\ \__/ /\ \__/  __  __  /\ \__/       
       \ \ ,__\\ \ ,__\/\ \/\ \ \ \ ,__\      
        \ \ \_/ \ \ \_/\ \ \_\ \ \ \ \_/      
         \ \_\   \ \_\  \ \____/  \ \_\       
          \/_/    \/_/   \/___/    \/_/       

       v1.5.0 Kali Exclusive <3
________________________________________________

 :: Method           : GET
 :: URL              : http://10.10.42.238/FUZZ
 :: Wordlist         : FUZZ: /usr/share/seclists/Discovery/Web-Content/directory-list-lowercase-2.3-medium.txt
 :: Extensions       : .txt .zip .php .bak .sql .sh 
 :: Follow redirects : true
 :: Calibration      : false
 :: Timeout          : 10
 :: Threads          : 40
 :: Matcher          : Response status: 200,204,301,302,307,401,403,405,500
 :: Filter           : Response status: 403
 :: Filter           : Response size: 0
________________________________________________

                        [Status: 200, Size: 19607, Words: 2975, Lines: 540, Duration: 177ms]
assets                  [Status: 200, Size: 1505, Words: 100, Lines: 20, Duration: 152ms]
v2                      [Status: 200, Size: 2619, Words: 422, Lines: 53, Duration: 147ms]
```

navigate to the `v2` dir on the browser.

![[Pasted image 20230112214336.png]]

got redirected to admin login page, tried to bypass the login page but failed non workd. let's register an account.

![[Pasted image 20230112214535.png]]

registered a new account.

![[Pasted image 20230112215441.png]]

logged in using the new acct created, after playing around navigated the `resetuser` button, we got a password reset page. 

![[Pasted image 20230112220155.png]]

fill in new details and intercept the requests using burp.

![[Pasted image 20230112220300.png]]

change the `user@skycouriers.thm` to `admin@sky.thm`. response 

```
HTTP/1.1 200 OK
Date: Thu, 12 Jan 2023 21:03:47 GMT
Server: Apache/2.4.41 (Ubuntu)
Expires: Thu, 19 Nov 1981 08:52:00 GMT
Cache-Control: no-store, no-cache, must-revalidate
Pragma: no-cache
refresh: 3;url=ResetUser.php
Content-Length: 37
Connection: close
Content-Type: text/html; charset=UTF-8

Password changed. 
Taking you back...
```

great we changed admin password now let's login as admin using the changed password.

![[Pasted image 20230112221317.png]]

boom! we are admin.

![[Pasted image 20230112221744.png]]

checking the page source found an hidden directory. `/v2/profileimages/`  that was comment out of sight.

![[Pasted image 20230112221941.png]]
go back to the profile and upload a cmd shell file. let's navigate to the `/v2/profileimages/` and call our shell.php

![[Pasted image 20230112222114.png]]
and boom we got RCE, let's get a reverse shell.

![[Pasted image 20230112222320.png]]
got a reverse shell.

## Privilege escalation

