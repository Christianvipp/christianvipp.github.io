Recon :

Rust scan to find open ports.
![[2024-01-11_16-22.png]]

Scanning :

Nmap scan to identify open ports services and versions.

![[2024-01-11_16-22_1.png]]

Visiting the web server on port 80


![[2024-01-11_16-23.png]]

A welcome message and and information the site is under development.

![[2024-01-11_16-23_1.png]]

A directory with revealed /mail hidden endpoint.

![[2024-01-11_16-24.png]]

we got a webpage of the conversatin between the workers and it has a swag.thm domain, will add that to the hosts file. and also a .pcap. i will download and analyse with wireshark.

![[2024-01-11_18-23.png]]

Analysing revealed a user attempting login to a  vhost(development.swag.thm) also added it to hosts file and the path to the host and the credentials. Navigating to it view an admin login form.
![[2024-01-11_18-26.png]]

Login with the found credentials.


![[2024-01-11_18-27.png]]

There is an input field where we could enter  a command and there is no sort of output back, Intercept the traffic with reveals there is a command ......

tried couple of payloads, no luck. 

we can attempt to test with blind command injection where the target is vulnerable but does not output anything back.


Set up a tcpdump listener and pinged my ip on tun0 interface!

![[2024-01-11_18-32_1.png]]


![[2024-01-11_18-32.png]]

There is response back, will get reverse shell.

![[2024-01-11_18-39.png]]

There is a shell.

![[2024-01-11_18-39_1.png]]


Privilege escalation : 

The current user is www-data, there is a user jake. 
The cronjob appears to be copying public ssh keys from **/opt/.backup/** to the user jake .ssh directory. Navigating to the directory. there is universal read and write permission to the file. ![[2024-01-11_18-52.png]]

Generate a ssh key pairs ![[2024-01-12_12-48.png]]

and edit the file.

![[2024-01-12_12-53_1.png]]

Got a ssh shell, further enumeration to get root!![[2024-01-12_12-53.png]]

Ran sudo -l,the user is permitted to run one command without password.![[2024-01-12_12-57.png]]

checked gtfobins, great resource.![[2024-01-12_12-58.png]]

Running it but with the path,we have a root shell!

![[2024-01-12_12-56.png]]

pcap analysis, blind command injection, binary exploitation.