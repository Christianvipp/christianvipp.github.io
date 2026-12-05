Recon

A simple rust scan to find open ports, ![[2024-01-23_14-49.png]]

2 opened ports, 22 and 80.

Scanning : 
Nmap scan  to identify the services and versions. ![[2024-01-23_14-50.png]]
 ssh on 22 and apache on 80. script scan returned few useful information about the http title which is gila cms, and the robots.txt file.

Enumeration : 

Navigating the website, simple webpage showing gila cms and a blog post titled hello world...
![[2024-01-23_14-55.png]]

After checking around, didnt really get anything, checked for gila cms exploits, got couples of exploits, requires authentication. will do further enumeration and virtual host fuzzing.

Got one result back. dev.cmess.thm

![[2024-01-23_16-09.png]]

Add that to the host file. 

Exploitation : 

Visiting it, there are information about a bug which is still pending to be fixed and a password for andre@cmess.thm 

Logged in to /login with the credentials and navigated to /admin to find the admin panel. 

A previous exploit i got from exploit-db which is rce and requires the user to be authenticated and abuses the m....... to upload a reverse shell. ![[2024-01-23_16-33.png]]

There is a reverse shell back. ![[2024-01-23_16-35.png]]

Great, futher enumeration to escalate privileges. 

After checking around, In /var/www/html where gila files are hosted, there is config.php file which contain db credentails. 
![[2024-01-23_16-53.png]]

will access the database with it and dump the database which for some reasons was not working, will continue further enumeration.

Checking /opt, there is a hidden password file with .bak extension. concatenating the content is andre's backup password. 

Would attempt to login with ssh with those credential.

Great, now have access to user andre, 
![[2024-01-23_17-06.png]]

get the user's flag
![[2024-01-23_17-11.png]]

and will continue further enumeration to get root access.

Running linpeas on the target, we have a cron job running, It is going to /home/andre/backup directory and running tar command as a wildcard( * *).

![[2024-01-23_17-15.png]]
To exploit this

Would navigate to andre's directory and create a file in the backup directory and what it does is that it basically copies bash to a temporary location and saves the same as rootbash and then we give rootbash suid permission) 
![[2024-01-23_17-46.png]]

and we play the waiting game.

Looking at the tmp directory we have it.

execute with ./rootbash -p and get a root shell.

Till another time. 

