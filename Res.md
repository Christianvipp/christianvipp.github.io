Platform : Tryhackme
Level : Easy

Recon : 

A quick rust-scan shows 2 open ports 80 and 6379.
![[2023-11-12_22-16.png]]

Scanning :

A nmap scan shows we have http and redis and their respective versions.

![[2023-11-12_22-17.png]]

Enumeration : 

I started enumeration with the port 80, visiting the website shows a default apache web page. ![[2023-11-12_22-22.png]]

I performed a directory busting and got nothing.
![[2023-11-12_22-57.png]]

I also tried ffuf incase :)![[2023-11-12_22-57_1.png]]

Nothing................

Then enumeration for redis server begins.

I actually didnt really know anything about redis, but i read this blog and got an insight. (https://book.hacktricks.xyz/network-services-pentesting/6379-pentesting-redis)

##### Redis is an open source (BSD licensed), in-memory **data structure store**, used as a **database**, cache and message broker. By default and commonly Redis uses a plain-text based protocol.


Hacktricks gives a comprehensive and extensive metholodogies and techniques to exploit redis server. but i tried the webshell route to upload the webshell to the web root folder and access the webshell from webserver. 
![[2023-11-12_23-09.png]]

Exploitation :

Trying to access the reverse from the website worked and i got a rce. 
![[2023-11-12_23-12.png]]

Further exploitation to get reverse shell. I used this payload from revshells.com 
![[2023-11-12_23-17.png]]

And boom, i got a reverse shell to the target. ![[2023-11-12_23-19.png]]

Post Exploitation:

Let's stabilize the shell and upgrade it.

```bash
python -c 'import pty; pty.spawn("/bin/bash")'
```

```bash
Ctrl-Z
```

```bash
stty raw -echo;fg
```

Visiting the user home directory, the first flag was found.
![[2023-11-12_23-27.png]]
Now i got to enumerate and escalate privileges. Let's go!!!

Checking for suid binaries for root user, found xxd. 
![[2023-11-12_23-34.png]]
checked gtfobins and found we can read any file on the system with the privilege of the root user. ![[2023-11-12_23-39.png]]
Now, this privilege escalation route is a subtle because i am not the root user but i can use the vulnerable xxd binary to read any file on the target system.
Let's use it to read the root.txt file!![[2023-11-12_23-48.png]]
 But seems like we have to find the user password,  a file where user details are stored on linux systems is the shadow file located in the /etc directory. i got the user hash 
 ![[2023-11-13_00-01.png]]
 
i proceeded to crack and luckily i got the password and switched to the local user.
![[2023-11-13_00-00_1.png]]
Running the command sudo -l we realize we can run all commands as root with sudo. Sexy init
![[2023-11-13_00-04.png]]

i will switch to the root user using sudo su and get the last flag again.
![[2023-11-13_00-05.png]]

Till next time hackers.