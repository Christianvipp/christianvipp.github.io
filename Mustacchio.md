
Recon :

Rust scan to find open ports![[2024-01-08_16-15.png]]

Scanning : 

Nmap scan to identify the services and version running on those ports![[2024-01-08_16-21.png]]

Enumeration : 

Two web servers, port 80 first, visiting it and checking around was  website about mustaches.![[2024-01-08_16-23.png]]

I would fuzz for hidden directories.
![[2024-01-08_16-37.png]]

Navigating to /custom. we got 2 more directories and /css & /js. In /js we have 2  files listed, users.bak seems interesting. 

![[2024-01-08_16-40.png]]

Downloading users.bak and concatenating the content shows a credentials but password's hashed. ![[2024-01-08_16-38.png]]

Cracking with John we have the password. 

![[2024-01-08_16-42.png]]

From the nmap scan earlier, the script scan showed that the web server on port 8765 is also same but leads to a login form. ![[2024-01-08_16-43_1.png]]

Would test the credentials there.

![[2024-01-08_16-44.png]]

Fortunately, we got access and we can continue testing.

Viewing the source code disclosed some information.![[2024-01-08_16-58.png]]

we see a path in the js script and a comment about a user (barry) and his ssh-key. we also have an idea the site utilizes XML to process comments, we could try to test for xxe but first detect it.  

Navigate to the path in the script /auth/dont-forget.bak, download the file and concatenate it and there was a XML format, stating how we wasted our time but no, we didn't the XML format looks similar to what would have in the comments. we could use it as a template for our payload to exploit but let's detect first.

Entering a random comment just returns name,author and comment without no info we could try to intercept the traffic with burp.


![[2024-01-08_17-20.png]]

we have the content, we can test it. 

Looking at a detect payload from hacktricks, 
![[2024-01-09_10-55.png]]
we could edit the one we had in dontforget.bak and try to read retrieve the passwd file.

![[2024-01-09_10-59.png]]

it's vulnerable 

![[2024-01-09_11-00.png]]

We could use it to read barry ssh keys as stated in the comments.

![[2024-01-09_11-05.png]]

Login ssh as barry.

It's protected, so i cracked it with john.![[2024-01-09_11-19.png]]

Got access 

![[2024-01-09_11-36.png]]

first flag in user directory.

Escalate to 

Checking joe user home directory. a file belonged to root and has a suid bit set to it... 


![[2024-01-09_11-40.png]]

Running file shows it a executable dynamically linked and not stripped.![[2024-01-09_11-44.png]]

Running strings with the binary and analyzing, saw that the binary executed the `tail` command to show the content of the “/var/log/nginx/access.log” file
![[2024-01-09_11-47.png]]

Permission denied.

![[2024-01-09_11-44.png]]

Because the tail command is not using an absolute path, we should be able to get privilege escalation by using the PATH variable. Create a directory in /tmp and create the tail binary.


![[2024-01-09_12-06.png]]

Got the root flag! 

Thanks!