
Recon & Scanning :

![[2024-04-05_10-47.png]]

``` bash
nmap -p 22,80,139,445,3306,6667 -sC -sV 192.168.161.36 -T3
Starting Nmap 7.94SVN ( https://nmap.org ) at 2024-04-05 10:46 EDT
Nmap scan report for 192.168.161.36
Host is up (0.068s latency).

PORT     STATE SERVICE     VERSION
22/tcp   open  ssh         OpenSSH 6.6.1p1 Ubuntu 2ubuntu2.8 (Ubuntu Linux; protocol 2.0)
| ssh-hostkey: 
|   1024 b5:38:66:0f:a1:ee:cd:41:69:3b:82:cf:ad:a1:f7:13 (DSA)
|   2048 58:5a:63:69:d0:da:dd:51:cc:c1:6e:00:fd:7e:61:d0 (RSA)
|   256 61:30:f3:55:1a:0d:de:c8:6a:59:5b:c9:9c:b4:92:04 (ECDSA)
|_  256 1f:65:c0:dd:15:e6:e4:21:f2:c1:9b:a3:b6:55:a0:45 (ED25519)
80/tcp   open  http        Apache httpd 2.4.7 ((Ubuntu))
|_http-server-header: Apache/2.4.7 (Ubuntu)
| http-robots.txt: 4 disallowed entries 
|_/old/ /test/ /TR2/ /Backnode_files/
|_http-generator: Silex v2.2.7
|_http-title: Backnode
139/tcp  open  netbios-ssn Samba smbd 3.X - 4.X (workgroup: WORKGROUP)
445/tcp  open  netbios-ssn Samba smbd 4.3.11-Ubuntu (workgroup: WORKGROUP)
3306/tcp open  mysql       MySQL (unauthorized)
6667/tcp open  irc         InspIRCd
| irc-info: 
|   server: Admin.local
|   users: 1
|   servers: 1
|   chans: 0
|   lusers: 1
|   lservers: 0
|   source ident: nmap
|   source host: 192.168.45.156
|_  error: Closing link: (nmap@192.168.45.156) [Client exited]
Service Info: Hosts: LAZYSYSADMIN, Admin.local; OS: Linux; CPE: cpe:/o:linux:linux_kernel

Host script results:
| smb2-time: 
|   date: 2024-04-05T14:46:45
|_  start_date: N/A
|_clock-skew: mean: -3h20m00s, deviation: 5h46m24s, median: 0s
| smb-security-mode: 
|   account_used: guest
|   authentication_level: user
|   challenge_response: supported
|_  message_signing: disabled (dangerous, but default)
| smb-os-discovery: 
|   OS: Windows 6.1 (Samba 4.3.11-Ubuntu)
|   Computer name: lazysysadmin
|   NetBIOS computer name: LAZYSYSADMIN\x00
|   Domain name: \x00
|   FQDN: lazysysadmin
|_  System time: 2024-04-06T00:46:45+10:00
| smb2-security-mode: 
|   3:1:1: 
|_    Message signing enabled but not required
|_nbstat: NetBIOS name: LAZYSYSADMIN, NetBIOS user: <unknown>, NetBIOS MAC: <unknown> (unknown)

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 24.66 seconds

```

Enumeration :
here 

Will commence enumeration with the web server running on port 80

visiting the website, there is this backnode application, reviewed the source code which didnt give any lead, from the nmap scan, there are dissallowed entries which also didnt give any leads. 

![[2024-04-05_12-19.png]]

fuzzed for hidden endpoints.

![[2024-04-05_10-57.png]]

there are couple of endpoints returned, phpmyadmin and wordpress seems interesting. Tried default creds on phpmyadmin but no lead. 

Back to wordpress, after running wpscan against the target, the wp core version is 4.8.1 and it runs a theme "twentyfifteen". Checking exploits for both dont seem to be the right path. Attempted some user enumeration on the wp and there are 2 users, tried bruteforcing the wp login, after few mins, gave up on that... will leave that aside....

Will continue to enumeration on smb. 

LIsting the shares, there are 3 shares on the smb server.


![[2024-04-08_06-47.png]]

will attempt to connect to the share and see what information are available.

![[2024-04-08_06-49.png]]

wow, seems like the web root backup files and folder are been hosted on the smb server and attempting to read info.php file was accessible from the web browser but we do not have any write access to the share. 

Since there is a wordpress directory, there should be a config file and hopefully, we should have the credentials of the user 'admin' 

As guessed, there is the config file and we have it in the local device.

Viewing it, there is the credentials of the admin user![[2024-04-08_06-55.png]]
we can attempt to authenticate to the wordpress.

![[2024-04-08_07-02.png]]

Successfully logged in, we can attempt to get a reverse shell using an active theme, how to attack here : 


In the appearance section, to editor, pick any theme and modify the 404.php to a php reverse shell or a web shell, i will use a aweb shell from revshells.com 

![[2024-04-08_08-18.png]]

and try to acess the same file with the url. 

![[2024-04-08_08-19.png]]

will proceed to get a proper shell from here.

Got shell.![[2024-04-08_08-37.png]]

Privilege escalation 

Now, we have to escalate privileges to further compromise the target!

Got the first flag local.txt 
![[2024-04-08_08-39.png]]



how the exploit works : ```c
https://ricklarabee.blogspot.com/2018/07/ebpf-and-analysis-of-get-rekt-linux.html

