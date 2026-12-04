Platform: Proving Ground
Level : Easy

Reconnaissance : 
Performed a rustscan on the target to find open ports.![[2023-10-06_20-33.png]]

There are few quite numbers of ports on the target (21,22,80,139,445,7080,7601,8088). I will begin sccanning and enumeration to identify the services running those ports and version respectively.

Scanning : i performed an nmap scan using the -A flag which is for aggressive(which does ports, version identification,operating identification and script scanning) and the timing template -T4
![[2023-10-06_20-37.png]]![[2023-10-06_20-38.png]]

The scan result came back with quite few information. i will continue with enumeration.

Nmap didnt get all the ports as rustscan captured, i re-ran a nmap scan on those ports and got the results.

![[2023-10-06_21-51.png]]

Enumeration : 

FTP:
i decided ftp firstly, i attempted to connect to the server but anonymous login wasnt allowed, i did a vulnerability on the ftp server version but there were exploits that suit my need so i proceeded to the next port. 

HTTP 80:
i did a basic curl to the webpage and got some information.![[2023-10-06_20-56.png]]

Visiting the webpage shows this.![[2023-10-06_20-55.png]]

i tried default creds i didnt get anything. i will proceed my enumeration to other ports. Also did a vulnerability research on the web server version but didnt get anything either.

SMB: 
i ran  a enum4linux scan on the smb server using the -a flag/argument which stands for all, and these are the interesting information from the scan result.
we got the os version and smb server version![[2023-10-06_21-18.png]]
And some shares on the smb server ![[2023-10-06_21-18_1.png]]

and then some users![[2023-10-06_21-19.png]]

i attempted to bruteforce ssh and smb servers but didnt get anything too, i proceeded to the next port. 

HTTP 7601
Visiting this webpage showed same thing as on port 80, i performed a directory bruteforce and found quite a number of directories&files.


![[2023-10-06_21-55.png]]

Keys,Database and Secret stood out, i found a ssh id-rsa file in the /keys directory.
![[2023-10-06_21-55_1.png]]


![[2023-10-06_21-59.png]]

i set the permission to 600 as it best practice for ssh servers. it login as each users i got but didnt work.

Visiting /secret directory shows a list of file

![[2023-10-06_22-00.png]]

and we have a file "password.lst" which contain a list of possible passwords for a user.
![[2023-10-06_22-00_1.png]]

i downloaded the file to my machine using wget cli utility, i used hydra to bruteforce the ssh server and there was  a valid login for the user sepukku.

![[2023-10-06_22-17.png]]

 i attempted to login to the ssh server.
and got access to the ssh server.![[2024-04-03_18-56.png]]

Got the first flag in the user's home directory.
![[2024-04-03_19-07.png]]

the shell was rbash, so using `bash -p` bypass it and we can run all commands well now.


Will continue enumeration to find routes to escalates privileges.

Deployed linpeas on the target.