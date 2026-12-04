Platform : Tryhackme
Level : Easy

Recon : 
A quick rustscan shows 3 open ports on the target. ![[2023-11-23_11-34.png]]

Scanning:
Let's run some nmap to know the services and the version information about those open ports. ![[2023-11-23_11-34_1.png]]

After the nmap scan we see can have ftp,ssh and http and the ftp server permits anonymous login. i will proceed to login. ![[2023-11-23_11-34_2.png]]

Enumeration: 

After logging in, there are 2 text files, i downloaded them to my attacker machine. 

I visited the website and saw a static page. ![[2023-11-23_11-34_3.png]]

with an image of some anime characters and a conversation which i am not gonna bore you with. 

Performed a directory bruteforce and got one directory named images but nothing really.
![[2023-11-23_11-35.png]]

i will continue with the information already gathered. i viewed the 2 text files i got from the ftp server and one seems like a list of password i guessed and the other has some list of tasks to be done and then a name (lin). ![[2023-11-23_11-35_1.png]]

Ok, we can potentially use this list against the username we had, since ftp was accessible, the next service we could try to bruteforce is ssh. i will be using hydra for this task. ![[2023-11-23_11-35_2.png]]

Seems like i have an initail foothold to the target, i will login to the target via ssh.![[2023-11-23_11-54.png]]

And we are in. let's get the first flag which is in the desktop directory![[2023-11-23_11-54_1.png]]

Privilege Escalation:

Now, we need to escalate privileges to the root user, we can use automated script or do some manual enumeration. Running sudo -l shows  we can run the tar command with the sudo permission
![[2023-11-23_12-02.png]]
and then we can visit gftobins. ![[2023-11-24_17-48.png]]

now we can try the command. 
![[2023-11-23_12-04.png]]

Running it gives a root shell and we can navigate to the root's directory and get the last flag.

Till next time. stay safe folks.