first enumeration with nmap

```shell
# Nmap 7.94 scan initiated Tue Jul 25 16:01:42 2023 as: nmap -sC -sV -T4 -oN normal.txt -p 22,80 -Pn 192.168.158.79
Nmap scan report for 192.168.158.79
Host is up (0.12s latency).

PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 7.9p1 Debian 10+deb10u2 (protocol 2.0)
| ssh-hostkey: 
|   2048 67:34:48:1f:25:0e:d7:b3:ea:bb:36:11:22:60:8f:a1 (RSA)
|   256 4c:8c:45:65:a4:84:e8:b1:50:77:77:a9:3a:96:06:31 (ECDSA)
|_  256 09:e9:94:23:60:97:f7:20:cc:ee:d6:c1:9b:da:18:8e (ED25519)
80/tcp open  http    Apache httpd 2.4.38 ((Debian))
|_http-title: Site doesn't have a title (text/html).
|_http-server-header: Apache/2.4.38 (Debian)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
# Nmap done at Tue Jul 25 16:01:54 2023 -- 1 IP address (1 host up) scanned in 12.11 seconds
```

![[Pasted image 20230814184440.png]]
there is a web server running on port 80,opening it on a browser, got redirected to a page with image in it. 

![[Pasted image 20230814185154.png]]
fuzzing for hidden dir, got a dir `joomla`. 

![[Pasted image 20230814185253.png]]
checking the dir out, we can see a post about some joker and stuff.

![[Pasted image 20230814185423.png]]
using cewl to make a wordlist, 

![[Pasted image 20230814185528.png]]
navigate to the admin panel.

![[Pasted image 20230814190113.png]]
using burpsuite to bruteforce login for joomla admin.

![[Pasted image 20230814190228.png]]
cool we logged in using cred `joomla:Gotham`. 

![[Pasted image 20230814190550.png]]
uploaded a webshell php file. 

![[Pasted image 20230814191428.png]]
access the webshell, and boom we got RCE.

![[Pasted image 20230814191621.png]]
spawn a reverse shell.


## Privilege Escalation

![[Pasted image 20230814194621.png]]
found a config file in the `/var/www/html/joomla`, checking the content, got creds for mysql. `joomla:babyjoker`.

![[Pasted image 20230814194738.png]]
login to the db.

![[Pasted image 20230814194759.png]]
found some users and password hashes.

```mysql
Bane:YmFuZWlzaGVyZQ==
Aaron:YWFyb25pc2hlcmU=
Carnage:Y2FybmFnZWlzaGVyZQ==
buster:YnVzdGVyaXNoZXJlZmY=
rob:Pz8/QWxsSUhhdmVBcmVOZWdhdGl2ZVRob3VnaHRzPz8/ (???AllIHaveAreNegativeThoughts???) cracked
aunt:YXVudGlzIHRoZSBmdWNrIGhlcmU=
```
cool we cracked user rob's password cause he's the only valid user in the unix.

![[Pasted image 20230814195240.png]]
login ssh as user rob using the decoded password.

![[Pasted image 20230814202104.png]]
in the home dir of user `rob`, found a text file `Abnerineedyourhelp`, checking the content of the file, we got an encrypted text.

```
Gdkkn Cdzq, Zqsgtq rteedqr eqnl rdudqd ldmszk hkkmdrr ats vd rdd khsskd rxlozsgx enq ghr bnmchshnm. Sghr qdkzsdr sn ghr eddkhmf zants adhmf hfmnqdc. Xnt bzm ehmc zm dmsqx hm ghr intqmzk qdzcr, "Sgd vnqrs ozqs ne gzuhmf z ldmszk hkkmdrr hr odnokd dwodbs xnt sn adgzud zr he xnt cnm's."
Mnv H mddc xntq gdko Zamdq, trd sghr ozrrvnqc, xnt vhkk ehmc sgd qhfgs vzx sn rnkud sgd dmhflz. RSLyzF9vYSj5aWjvYFUgcFfvLCAsXVskbyP0aV9xYSgiYV50byZvcFggaiAsdSArzVYkLZ==
```
looks like a rot13 enc

```
Hello Dear, Arthur suffers from severe mental illness but we see little sympathy for his condition. This relates to his feeling about being ignored. You can find an entry in his journal reads, "The worst part of having a mental illness is people expect you to behave as if you don't."îNow I need your help Abner, use this password, you will find the right way to solve the enigma. STMzaG9wZTk5bXkwZGVhdGgwMDBtYWtlczQ0bW9yZThjZW50czAwdGhhbjBteTBsaWZlMA==
```
decoded the text from rot13 and we got a readable text. there's still an encoded base64 text. let's decode it.

```shell
┌──(n16hth4wk㉿n16hth4wk-sec)-[~/Documents/PG/GlasgowSmile]
└─$ echo "STMzaG9wZTk5bXkwZGVhdGgwMDBtYWtlczQ0bW9yZThjZW50czAwdGhhbjBteTBsaWZlMA==" | base64 -d
I33hope99my0death000makes44more8cents00than0my0life0
```
cool we got abner's password. let's login

![[Pasted image 20230814202649.png]]
bankai!!! we are in as abner. let's escalate privs further.

![[Pasted image 20230814210239.png]]
found a zip file `.dear_penguins.zip` in the `/var/www/joomla2/administrator/manifests/files` dir.

![[Pasted image 20230814210411.png]]
trying to unzip the file, we can see it is encrypted with a password. let's try decode it.

![[Pasted image 20230814210819.png]]
send the file to our kali machine. so we can crack it. after trying to crack the password, not working. decided to use abner's password:
`I33hope99my0death000makes44more8cents00than0my0life0`.

![[Pasted image 20230814212902.png]]
boom it worked, checking the content of the extracted file, we can see a password:  
`scf4W7q4B4caTMRhSFYmktMsn87F35UkmKttM5Bz`
```shell
abner@glasgowsmile:/tmp$ su penguin
Password: 
penguin@glasgowsmile:/tmp$ whoami
penguin
penguin@glasgowsmile:/tmp$
```
su user `penguin` using the password and bankai it worked.

![[Pasted image 20230814213532.png]]
found a SomeoneWhoHidesBehindAMask dir, checking the content we got to see some files there. 

![[Pasted image 20230814214416.png]]
there's a cronjob `.trash.old` running as root replacing the file with a reverse shell payload and wait for about 2 mins, got shell as root.

![[Pasted image 20230814214829.png]]
and we are through.
