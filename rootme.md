Platform : Tryhackme
Level: Easy

Reconnaissance : 
																																																																																															Performed a rustscan on the target to find open pos.
![[2023-10-08_09-35.png]]
There are 2 open ports on the target. 22 and 80

 I will begin scanning and enumeration to identify the services running those ports and version respectively								
Scanning : i performed an nmap scan using the -A flag which is for aggressive(which does ports, version identification,operating identification and script scanning) and the timing template -T4![[2023-10-08_09-35_1.png]]
we have ssh running on port 22 and service version OpenSSH 7.6p1 Ubuntu and http running on port 80 and with the apache web server with the version 2.4.29 and we deduce the Operating system is linux.

i used curl utility to check the http webpage for additional information.
![[2023-10-08_09-35_2.png]]
Visited the webpage.![[2023-10-08_10-44.png]]
Viewed the page source code but didnt get anything, proceeded to do a directory bruteforce. ![[2023-10-08_09-48.png]]
Got a quite few hidden directory, looked into /panel and found file upload utility![[2023-10-08_09-42.png]]
i Tried to upload webshell with the .php extension. ![[2023-10-08_09-43_1.png]]
but it doesnt permit uploading .php file, i attempted to do a file upload bypass, i  created a file with an array of different file extensions.

Below is the code of the webshell i uploaded to the server.![[2023-10-08_09-43.png]]
 i was able to upload with the .phtml extension. i added .phtml to the the original file extension which is ~webshell.php~
![[2023-10-08_09-47.png]]
![[2023-10-08_09-47_1.png]]


we have also use burpsuite to fuzz for it. 

Since we have a upload directory, this directory might potentailly contains files uploaded to the web server. Hopefully, i will find my webshell there.![[2023-10-08_09-48_1.png]]
 Oh, i found my webshell. this is in theory is suppose to give a console to run command that interacts with the operating system the web server is been hosted on. let's open it.![[2023-10-08_10-04.png]]
 Cool, it does, i ran system command "whoami" to see if it actually works. ![[2023-10-08_10-05.png]]
 Yes, got shell as www-data not bad, i got a python reverse shell from revshells.com 

 ![[2023-10-08_10-06.png]]
 
 and set up a listener using netcat.

![[2023-10-08_10-06_1.png]]Nice, the target connected back to my machine, i stabilized the shell since using python.![[2023-10-08_10-09.png]]

From the room on tryhackme, i was tasked to submit the content of a file called user.txt, used the find utility to find it![[2023-10-08_10-15.png]]
![[2023-10-08_10-15_1.png]]
I was expected to escalate privileges to a super user to find the last flag, there are 2 users on the system, rootme and test, nothing really in both user's directories., after few mins of enumeration, i searched for binaries with suid set to them.![[2023-10-08_10-23.png]]
i found python, and it's version was 2.7 , visited gftobins which is a great resource for different binaries exploitation techniques and methods. i searched for python and found the command to run to escalate privilege with the privilege of the owner of the file which was root.![[2023-10-08_10-26.png]]

i ran the command and got a new shell.![[2023-10-08_10-26_1.png]]
 whoami and id confirmed i was now root on the target.

Navigated to the root's directory and found the last flag.![[2023-10-08_10-28.png]]

Thank you for reading folks. 

file upload bypass , reverse shell , binary exploitation via suid 