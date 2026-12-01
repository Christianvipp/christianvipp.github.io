first enumeration with nmap

```shell
# Nmap 7.94 scan initiated Mon Aug 28 23:14:22 2023 as: nmap -p- --min-rate 1000 -oN fulltcp.txt -v -Pn 10.10.53.13
Nmap scan report for 10.10.53.13
Host is up (0.20s latency).
Not shown: 65518 filtered tcp ports (no-response)
PORT      STATE SERVICE
53/tcp    open  domain
88/tcp    open  kerberos-sec
135/tcp   open  msrpc
139/tcp   open  netbios-ssn
389/tcp   open  ldap
445/tcp   open  microsoft-ds
464/tcp   open  kpasswd5
593/tcp   open  http-rpc-epmap
636/tcp   open  ldapssl
3268/tcp  open  globalcatLDAP
5985/tcp  open  wsman
49665/tcp open  unknown
49668/tcp open  unknown
49669/tcp open  unknown
49670/tcp open  unknown
49673/tcp open  unknown
49691/tcp open  unknown

Read data files from: /usr/bin/../share/nmap
# Nmap done at Mon Aug 28 23:16:34 2023 -- 1 IP address (1 host up) scanned in 131.62 seconds
```
first run nmap full port scan to know what ports are open in the machine. let's run nmap script scan to know what services are running on these ports.

```shell
# Nmap 7.94 scan initiated Mon Aug 28 23:27:25 2023 as: nmap -sC -sV -T4 -oN normal.txt -p 53,88,135,139,389,445,464,593,3389,5985 -Pn 10.10.53.13
Nmap scan report for 10.10.53.13
Host is up (0.22s latency).

PORT     STATE    SERVICE       VERSION
53/tcp   open     domain        Simple DNS Plus
88/tcp   open     kerberos-sec  Microsoft Windows Kerberos (server time: 2023-08-28 22:27:34Z)
135/tcp  open     msrpc         Microsoft Windows RPC
139/tcp  open     netbios-ssn   Microsoft Windows netbios-ssn
389/tcp  open     ldap          Microsoft Windows Active Directory LDAP (Domain: vulnnet-rst.local0., Site: Default-First-Site-Name)
445/tcp  open     microsoft-ds?
464/tcp  open     kpasswd5?
593/tcp  open     ncacn_http    Microsoft Windows RPC over HTTP 1.0
3389/tcp filtered ms-wbt-server
5985/tcp open     http          Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
|_http-server-header: Microsoft-HTTPAPI/2.0
|_http-title: Not Found
Service Info: Host: WIN-2BO8M1OE1M1; OS: Windows; CPE: cpe:/o:microsoft:windows

Host script results:
| smb2-time: 
|   date: 2023-08-28T22:27:55
|_  start_date: N/A
| smb2-security-mode: 
|   3:1:1: 
|_    Message signing enabled and required
|_clock-skew: -1s

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Mon Aug 28 23:28:33 2023 -- 1 IP address (1 host up) scanned in 68.11 seconds
```
cool we kno what services are running on these ports. 


## Enumerating SMB

![[Pasted image 20230828235905.png]]
using smbclient to check for anonymously available shares, we can see we got 2 shares.

![[Pasted image 20230829000632.png]]
login to the Buiness share andd download the files available in it. 

![[Pasted image 20230829001201.png]]
same for the Enterprise share .

```shell
┌──(n16hth4wk👽n16hth4wk-sec)-[~/Documents/THM/Roasted]
└─$ impacket-lookupsid anonymous@10.10.95.64
Impacket v0.10.0 - Copyright 2022 SecureAuth Corporation                         
Password:
[*] Brute forcing SIDs at 10.10.95.64
[*] StringBinding ncacn_np:10.10.95.64[\pipe\lsarpc]
[*] Domain SID is: S-1-5-21-1589833671-435344116-4136949213
498: VULNNET-RST\Enterprise Read-only Domain Controllers (SidTypeGroup)
500: VULNNET-RST\Administrator (SidTypeUser)
501: VULNNET-RST\Guest (SidTypeUser)
502: VULNNET-RST\krbtgt (SidTypeUser)
512: VULNNET-RST\Domain Admins (SidTypeGroup)           
513: VULNNET-RST\Domain Users (SidTypeGroup)
514: VULNNET-RST\Domain Guests (SidTypeGroup)
515: VULNNET-RST\Domain Computers (SidTypeGroup)           
516: VULNNET-RST\Domain Controllers (SidTypeGroup)
517: VULNNET-RST\Cert Publishers (SidTypeAlias)
518: VULNNET-RST\Schema Admins (SidTypeGroup)
519: VULNNET-RST\Enterprise Admins (SidTypeGroup)      
520: VULNNET-RST\Group Policy Creator Owners (SidTypeGroup)
521: VULNNET-RST\Read-only Domain Controllers (SidTypeGroup)
522: VULNNET-RST\Cloneable Domain Controllers (SidTypeGroup)   
525: VULNNET-RST\Protected Users (SidTypeGroup)         
526: VULNNET-RST\Key Admins (SidTypeGroup)
527: VULNNET-RST\Enterprise Key Admins (SidTypeGroup)
553: VULNNET-RST\RAS and IAS Servers (SidTypeAlias)
571: VULNNET-RST\Allowed RODC Password Replication Group (SidTypeAlias)
572: VULNNET-RST\Denied RODC Password Replication Group (SidTypeAlias)
1000: VULNNET-RST\WIN-2BO8M1OE1M1$ (SidTypeUser)
1101: VULNNET-RST\DnsAdmins (SidTypeAlias)
1102: VULNNET-RST\DnsUpdateProxy (SidTypeGroup)
1104: VULNNET-RST\enterprise-core-vn (SidTypeUser)
1105: VULNNET-RST\a-whitehat (SidTypeUser)                              
1109: VULNNET-RST\t-skid (SidTypeUser)   
1110: VULNNET-RST\j-goldenhand (SidTypeUser)           
1111: VULNNET-RST\j-leet (SidTypeUser)
```
using impacket-lookupsid to get lists of available users on the domain.

![[Pasted image 20230831012517.png]]
using `impacket-GetNPUsers` with the available user list, we got a tgt hash for user `t-skid`.

```
$krb5asrep$23$t-skid@VULNNET-RST.LOCAL:6d9f6384308645e2e9981a98737440e6$4f8642c2aae220ee2fc3acca78d623642ef3a0d7ab0f9e1a40b20375621efeb6d643709c0147469a2695505e803c7daa9e82610974b1cd015c754fdcc2376ee3ceb80a197aedae0e6f5a66b1696e2cc486ff4b216b3be518edd5f02193dcb930ed11f97febe2f9e406688a9fa48f44cd28f105d87303859c8cc94a35eac088807012d1bb0d5d671163b28dd6d39cb1966d1f70d6e67078b532d682bd9246c9abd55762e09480d13e99e8bec395f7fb9197fff506790a9b1757cff962b65f717ca014cfd3801a4433af1fe8f0c9b5810bafbf83fbd46d7c57f626eb26dd3c52353b555444107516a70a33fbd51d032a565af4da9d88a1
```
let's crack with hashcat.

![[Pasted image 20230831012729.png]]
cracked the hash to `tj072889*`. cool we now have a cred `t-skid:tj072889*`. let's check what services we have access to.

![[Pasted image 20230831014541.png]]
checking if we had access to any service using crackmapexec, we access to smb but can't spawn a shell, we don't have access to winrm.

![[Pasted image 20230831013806.png]]
using the same cred gotten from earlier to request a kerberos user, and tgt, we got a user and hash. `enterprise-core-vn`.

![[Pasted image 20230831014753.png]]
cracked the password hash to `ry=ibfkfv,s6h,`.

![[Pasted image 20230831015152.png]]
using cme to check what services we have access to, we can see we have `winrm`.

![[Pasted image 20230831034300.png]]
cool we logged in to winrm with cred `enterprise-core-vn:ry=ibfkfv,s6h,`.

![[Pasted image 20230831040012.png]]
using smbmap to enumerate smb using the cred, we can see we have read access to `NETLOGON and SYSVOL`. let's check em out.

![[Pasted image 20230831040244.png]]
found a file in the `NETLOGON` share, downloaded it. 

![[Pasted image 20230831040607.png]]
checking the content of the `ResetPassword.vbs` file, we got to see cred for another user. `a-whitehat:bNdKVkjv3RR9ht`. 

![[Pasted image 20230831040956.png]]
using crackmapexec to check what service we have access to, we can see we have access to smb and we are domain admin. for some reason, winrm has been laggy. 

![[Pasted image 20230831041805.png]]
using `impacket-wmiexec` we got shell iinto the box. winrm is laggy

