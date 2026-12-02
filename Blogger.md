Platform : Proving Grounds
Level : Easy 

Recon :
A rustscan as usual ![[2023-10-14_18-04_1.png]]

two open port 22 and 80, by default, we know that is ssh and http.

Scanning : 
let's go ahead and scan those ports to know which services runs on those ports and their versions. ![[2023-10-14_18-04_2.png]]

ssh and http with their respective versions and we can deduce the os is linux. 

Enumeration:

![[2023-10-14_18-04.png]]

i ran a curl command to the webserver maybe we can get some information in the headers. 
Visiting the webpage shows a portfolio![[2023-10-14_18-06.png]]

Fuzzed for hidden directories, got few directories back, /assets, /images, /css, /js. visting assets, there were few other directories, going to /fonts/blog, there was a strange redirection and a change in the hostname, ![[2023-10-14_18-19.png]]

Looks like a wordpress site, added the hostname to my hosts file.

![[2023-10-14_18-20.png]]

Taking a quick look at wappalyzer made me realize it's running an old version of wordpress. ![[2023-10-14_18-21.png]]


I will use wpscan to scan the site, wpscan is a powerful cms scanner specifically for wordpress sites with alot of scanning capabilities like user enumeration, plugins detection and themes detection, alot of powerful features.

Doing some aggressive plugin detection shows that a vulnerable plugin is running on the site, 
![[2023-10-14_18-59.png]]

Gaining Access/Foothold:

After a google search, the plugin is vulnerable to an arbitrary file upload vulnerability, it has a public exploit and also has a metasploit exploit module but it didnt work for me, 
![[2023-10-14_19-14.png]]

i decided to exploit it manually, shall we?

Go to a blog and attempt to make a comment, there is an upload functionality for a image files. 
![[2023-10-14_19-16.png]]

Trying to upload any other files apart from an image throws an error. !![[2023-10-14_19-18.png]]

After a several attempt to bypass the filter, i was able to bypass it via file headers type, If a server allows the upload of a specific type of file it checks the files via different mechanisms to make sure the filetype allowed is uploaded.
like file extension, file type headers, like some sort of blacklists etc. 

but as a hacker, our aim to try to bypass the normal mechanism of how things work. 

i was able to trick the server to believe i was a uploading a gif file by injecting a gif filetype header to a reverse shell file i got from pentestmonkey.
![[2023-10-14_19-19.png]]

then filled the other forms and then sent it.
![[2023-10-14_19-23.png]]
Meanwhile i already created a netcat listener, as soon as the comment was posted to the server, it was executed hence how php works, and i got a reverse shell. ![[2023-10-14_19-23_1.png]]

we got shell as www-data, fair enough, let's find flags. there were 3 users on the target host, navigated to the user james and listed the directory content and got the first flag. ![[2023-10-14_19-38.png]]


Privilege Escalation:
To access other users on the target gave a permission denied error, i guess its time for privilege elevation. 

After several enumeration, user vagrant user is also as the password, 
![[2023-10-14_19-31.png]]

i also made a manual enumeration to escalate privilege and realized i was able to vertically escalate privileges to a user vagrant because the user has permissions to run all commands on the target without password.![[2023-10-14_19-35.png]]

I got a root access and got flag! 
great box.

cms enumeration, file upload bypass,vertical privilege escalation.